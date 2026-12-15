/**
 * Discount codes service (MOCK).
 *
 * Codes are stored in the browser's localStorage so the review page and the
 * admin page can be tried end to end without a server. This is NOT secure and
 * NOT shared between devices: it will be replaced by API calls
 * (POST /api/reviews, GET/PATCH /api/discounts/:code) when the backend is built.
 */
import { discountConfig } from '../data/discount'
import type { CodeStatus, DiscountCode, ReviewFormData } from '../types'
import { normalizeEmail, normalizePhone } from '../utils/validators'

const STORAGE_KEY = 'restaurant.discountCodes'
const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789' // no 0/O/1/I to avoid confusion
const DAY_MS = 24 * 60 * 60 * 1000

export class DuplicateDiscountError extends Error {
  constructor() {
    super('A discount code already exists for this phone or email.')
    this.name = 'DuplicateDiscountError'
  }
}

function load(): DiscountCode[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]') as DiscountCode[]
  } catch {
    return []
  }
}

function save(codes: DiscountCode[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(codes))
}

export function normalizeCode(code: string): string {
  return code.trim().toUpperCase()
}

export function generateCode(random: () => number = Math.random): string {
  let suffix = ''
  for (let i = 0; i < 6; i++) {
    suffix += CODE_ALPHABET[Math.floor(random() * CODE_ALPHABET.length)]
  }
  return `DN-${suffix}`
}

export function getCodeStatus(entry: DiscountCode | undefined, now: Date = new Date()): CodeStatus {
  if (!entry) return 'not_found'
  if (entry.usedAt) return 'used'
  if (new Date(entry.expiresAt) < now) return 'expired'
  return 'valid'
}

/** Creates one code per customer: a phone or email can only get one code. */
export function createDiscount(review: ReviewFormData, now: Date = new Date()): DiscountCode {
  const codes = load()
  const phone = normalizePhone(review.phone)
  const email = normalizeEmail(review.email)

  if (codes.some((entry) => entry.phone === phone || entry.email === email)) {
    throw new DuplicateDiscountError()
  }

  let code = generateCode()
  while (codes.some((entry) => entry.code === code)) code = generateCode()

  const discount: DiscountCode = {
    code,
    percent: discountConfig.percent,
    phone,
    email,
    createdAt: now.toISOString(),
    expiresAt: new Date(now.getTime() + discountConfig.validityDays * DAY_MS).toISOString(),
    usedAt: null,
  }

  save([...codes, discount])
  return discount
}

export function findDiscount(code: string): DiscountCode | undefined {
  const target = normalizeCode(code)
  return load().find((entry) => entry.code === target)
}

/** Marks a valid code as used. Returns the status before redeeming. */
export function redeemDiscount(code: string, now: Date = new Date()): CodeStatus {
  const codes = load()
  const target = normalizeCode(code)
  const entry = codes.find((item) => item.code === target)
  const status = getCodeStatus(entry, now)

  if (status === 'valid' && entry) {
    entry.usedAt = now.toISOString()
    save(codes)
  }
  return status
}
