import { discountConfig } from '../data/discount'
import type { IssuedDiscount, ReviewFormData } from '../types'
import { ApiError } from './client'

// Demo mode: the site is deployed without the API (VITE_DEMO_MODE=true on Vercel).
// Discount codes are generated in the browser so visitors can try the /review flow.

const STORAGE_KEY = 'dar-nakha-demo-customers'
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
const DAY_MS = 24 * 60 * 60 * 1000

export function isDemoMode(): boolean {
  return import.meta.env.VITE_DEMO_MODE === 'true'
}

function randomCode(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(6))
  return `DN-${Array.from(bytes, (b) => CODE_CHARS[b % CODE_CHARS.length]).join('')}`
}

function readCustomers(): string[] {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    return Array.isArray(stored) ? stored.filter((value) => typeof value === 'string') : []
  } catch {
    return []
  }
}

/** Mirrors POST /api/reviews: one code per phone and per email (remembered in this browser). */
export async function submitDemoReview(data: ReviewFormData): Promise<IssuedDiscount> {
  const keys = [`phone:${data.phone.replace(/\D/g, '')}`, `email:${data.email.trim().toLowerCase()}`]
  const customers = readCustomers()
  if (keys.some((key) => customers.includes(key))) {
    throw new ApiError(409, 'DUPLICATE_CUSTOMER', 'A discount code was already issued for this phone or email')
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...customers, ...keys]))

  return {
    code: randomCode(),
    percent: discountConfig.percent,
    expiresAt: new Date(Date.now() + discountConfig.validityDays * DAY_MS).toISOString(),
  }
}
