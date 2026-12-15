import { beforeEach, describe, expect, it } from 'vitest'
import {
  createDiscount,
  DuplicateDiscountError,
  findDiscount,
  generateCode,
  getCodeStatus,
  redeemDiscount,
} from './discountService'

const review = { rating: 5, comment: '', phone: '0612345678', email: 'Sara@Gmail.com' }
const now = new Date('2026-12-14T12:00:00Z')

describe('discountService', () => {
  beforeEach(() => localStorage.clear())

  it('generates codes in the DN-XXXXXX format', () => {
    expect(generateCode()).toMatch(/^DN-[A-Z2-9]{6}$/)
  })

  it('creates a 10% code valid for 30 days', () => {
    const discount = createDiscount(review, now)
    expect(discount.percent).toBe(10)
    expect(discount.expiresAt).toBe('2027-01-13T12:00:00.000Z')
    expect(getCodeStatus(discount, now)).toBe('valid')
  })

  it('gives only one code per phone or email', () => {
    createDiscount(review, now)
    expect(() => createDiscount({ ...review, email: 'other@gmail.com', phone: '+212612345678' }, now)).toThrow(
      DuplicateDiscountError,
    )
    expect(() => createDiscount({ ...review, phone: '0700000000', email: 'sara@gmail.com' }, now)).toThrow(
      DuplicateDiscountError,
    )
  })

  it('redeems a code only once', () => {
    const { code } = createDiscount(review, now)
    expect(redeemDiscount(code.toLowerCase(), now)).toBe('valid')
    expect(redeemDiscount(code, now)).toBe('used')
    expect(getCodeStatus(findDiscount(code), now)).toBe('used')
  })

  it('detects expired and unknown codes', () => {
    const { code } = createDiscount(review, now)
    expect(redeemDiscount(code, new Date('2027-02-01T00:00:00Z'))).toBe('expired')
    expect(redeemDiscount('DN-NOPE00', now)).toBe('not_found')
  })
})
