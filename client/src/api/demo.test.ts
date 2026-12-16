import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  DEMO_STAFF_LOGIN,
  demoLogin,
  demoLogout,
  getDemoDiscount,
  getDemoStaff,
  isDemoMode,
  redeemDemoDiscount,
  submitDemoReview,
} from './demo'

const review = { rating: 5, comment: '', phone: '06 12 34 56 78', email: 'Sara@Gmail.com', consent: true }

describe('demo mode', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.useRealTimers()
  })

  it('is enabled only when VITE_DEMO_MODE is "true"', () => {
    vi.stubEnv('VITE_DEMO_MODE', '')
    expect(isDemoMode()).toBe(false)
    vi.stubEnv('VITE_DEMO_MODE', 'true')
    expect(isDemoMode()).toBe(true)
  })

  it('issues a 10% code valid for 7 days', async () => {
    const discount = await submitDemoReview(review)
    expect(discount.code).toMatch(/^DN-[A-Z2-9]{6}$/)
    expect(discount.percent).toBe(10)
    const days = (new Date(discount.expiresAt).getTime() - Date.now()) / (24 * 60 * 60 * 1000)
    expect(days).toBeCloseTo(7, 1)
  })

  it('refuses a second code for the same phone or email', async () => {
    await submitDemoReview(review)
    await expect(submitDemoReview({ ...review, email: 'other@gmail.com' })).rejects.toMatchObject({
      code: 'DUPLICATE_CUSTOMER',
    })
    await expect(submitDemoReview({ ...review, phone: '0700000000', email: ' sara@gmail.com ' })).rejects.toMatchObject({
      code: 'DUPLICATE_CUSTOMER',
    })
    await expect(submitDemoReview({ ...review, phone: '0700000000', email: 'new@gmail.com' })).resolves.toBeDefined()
  })

  it('logs in only with the demo account and keeps the session', async () => {
    await expect(demoLogin(DEMO_STAFF_LOGIN.email, 'wrong')).rejects.toMatchObject({ status: 401 })
    expect(await getDemoStaff()).toBeNull()

    await demoLogin(DEMO_STAFF_LOGIN.email, DEMO_STAFF_LOGIN.password)
    expect(await getDemoStaff()).not.toBeNull()

    await demoLogout()
    expect(await getDemoStaff()).toBeNull()
  })

  it('verifies and redeems an issued code once', async () => {
    const { code } = await submitDemoReview(review)

    const found = await getDemoDiscount(code.toLowerCase())
    expect(found).toMatchObject({ code, status: 'valid', phone: '06****5678', usedAt: null })
    expect(found).not.toHaveProperty('email')

    expect(await redeemDemoDiscount(code)).toMatchObject({ status: 'used' })
    expect((await getDemoDiscount(code)).status).toBe('used')
    await expect(redeemDemoDiscount(code)).rejects.toMatchObject({ code: 'CODE_USED' })
  })

  it('reports unknown and expired codes', async () => {
    await expect(getDemoDiscount('DN-AAAAAA')).rejects.toMatchObject({ status: 404 })

    const { code } = await submitDemoReview(review)
    vi.useFakeTimers()
    vi.setSystemTime(Date.now() + 8 * 24 * 60 * 60 * 1000)
    expect((await getDemoDiscount(code)).status).toBe('expired')
    await expect(redeemDemoDiscount(code)).rejects.toMatchObject({ code: 'CODE_EXPIRED' })
  })
})
