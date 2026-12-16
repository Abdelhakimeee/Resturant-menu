import type { StaffDiscount } from '../types'
import { apiFetch } from './client'
import { getDemoDiscount, isDemoMode, redeemDemoDiscount } from './demo'

const path = (code: string) => `/api/discounts/${encodeURIComponent(code.trim().toUpperCase())}`

export async function getDiscount(code: string): Promise<StaffDiscount> {
  if (isDemoMode()) return getDemoDiscount(code)

  return (await apiFetch<{ discount: StaffDiscount }>(path(code))).discount
}

export async function redeemDiscount(code: string): Promise<StaffDiscount> {
  if (isDemoMode()) return redeemDemoDiscount(code)

  return (await apiFetch<{ discount: StaffDiscount }>(`${path(code)}/redeem`, { method: 'POST' })).discount
}
