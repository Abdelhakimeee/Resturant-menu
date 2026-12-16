import { discountConfig } from '../data/discount'
import type { IssuedDiscount, ReviewFormData, StaffDiscount, StaffMember } from '../types'
import { ApiError } from './client'

// Demo mode: the site is deployed without the API (VITE_DEMO_MODE=true on Vercel).
// Reviews, staff login and code checks run in the browser, and data stays in this browser only.

/** Public demo account, shown on the login page. Not a real credential. */
export const DEMO_STAFF_LOGIN = { email: 'admin@darnakha.demo', password: 'demo1234' }
const DEMO_STAFF: StaffMember = { id: 'demo', name: 'حساب تجريبي' }

const DISCOUNTS_KEY = 'dar-nakha-demo-discounts'
const SESSION_KEY = 'dar-nakha-demo-session'
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
const DAY_MS = 24 * 60 * 60 * 1000

interface DemoDiscount {
  code: string
  percent: number
  phone: string
  email: string
  expiresAt: string
  usedAt: string | null
}

export function isDemoMode(): boolean {
  return import.meta.env.VITE_DEMO_MODE === 'true'
}

function readDiscounts(): DemoDiscount[] {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(DISCOUNTS_KEY) ?? '[]')
    return Array.isArray(stored) ? (stored as DemoDiscount[]) : []
  } catch {
    return []
  }
}

function saveDiscounts(discounts: DemoDiscount[]) {
  localStorage.setItem(DISCOUNTS_KEY, JSON.stringify(discounts))
}

function randomCode(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(6))
  return `DN-${Array.from(bytes, (b) => CODE_CHARS[b % CODE_CHARS.length]).join('')}`
}

const normalizePhone = (phone: string) => phone.replace(/\D/g, '')
const normalizeEmail = (email: string) => email.trim().toLowerCase()
const maskPhone = (phone: string) => `${phone.slice(0, 2)}****${phone.slice(-4)}`

function toStaffDiscount(discount: DemoDiscount): StaffDiscount {
  const status = discount.usedAt ? 'used' : new Date(discount.expiresAt) < new Date() ? 'expired' : 'valid'
  const { email: _email, ...rest } = discount
  return { ...rest, phone: maskPhone(discount.phone), status }
}

/** Mirrors POST /api/reviews: one code per phone and per email. */
export async function submitDemoReview(data: ReviewFormData): Promise<IssuedDiscount> {
  const phone = normalizePhone(data.phone)
  const email = normalizeEmail(data.email)
  const discounts = readDiscounts()
  if (discounts.some((d) => d.phone === phone || d.email === email)) {
    throw new ApiError(409, 'DUPLICATE_CUSTOMER', 'A discount code was already issued for this phone or email')
  }

  const discount: DemoDiscount = {
    code: randomCode(),
    percent: discountConfig.percent,
    phone,
    email,
    expiresAt: new Date(Date.now() + discountConfig.validityDays * DAY_MS).toISOString(),
    usedAt: null,
  }
  saveDiscounts([...discounts, discount])
  return { code: discount.code, percent: discount.percent, expiresAt: discount.expiresAt }
}

export async function demoLogin(email: string, password: string): Promise<StaffMember> {
  if (normalizeEmail(email) !== DEMO_STAFF_LOGIN.email || password !== DEMO_STAFF_LOGIN.password) {
    throw new ApiError(401, 'INVALID_CREDENTIALS', 'Invalid email or password')
  }
  localStorage.setItem(SESSION_KEY, '1')
  return DEMO_STAFF
}

export async function demoLogout(): Promise<void> {
  localStorage.removeItem(SESSION_KEY)
}

export async function getDemoStaff(): Promise<StaffMember | null> {
  return localStorage.getItem(SESSION_KEY) ? DEMO_STAFF : null
}

function findDiscount(code: string): DemoDiscount {
  const found = readDiscounts().find((d) => d.code === code.trim().toUpperCase())
  if (!found) throw new ApiError(404, 'CODE_NOT_FOUND', 'Discount code not found')
  return found
}

/** Mirrors GET /api/discounts/:code. */
export async function getDemoDiscount(code: string): Promise<StaffDiscount> {
  return toStaffDiscount(findDiscount(code))
}

/** Mirrors POST /api/discounts/:code/redeem: a valid code can be used once. */
export async function redeemDemoDiscount(code: string): Promise<StaffDiscount> {
  const current = toStaffDiscount(findDiscount(code))
  if (current.status === 'used') throw new ApiError(409, 'CODE_USED', 'Discount code already used')
  if (current.status === 'expired') throw new ApiError(409, 'CODE_EXPIRED', 'Discount code expired')

  const usedAt = new Date().toISOString()
  saveDiscounts(readDiscounts().map((d) => (d.code === current.code ? { ...d, usedAt } : d)))
  return { ...current, usedAt, status: 'used' }
}
