import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ApiError } from './client'
import { isDemoMode, submitDemoReview } from './demo'

const review = { rating: 5, comment: '', phone: '06 12 34 56 78', email: 'Sara@Gmail.com', consent: true }

describe('demo mode', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => vi.unstubAllEnvs())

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
    await expect(submitDemoReview({ ...review, phone: '0700000000', email: ' sara@gmail.com ' })).rejects.toBeInstanceOf(
      ApiError,
    )
    await expect(submitDemoReview({ ...review, phone: '0700000000', email: 'new@gmail.com' })).resolves.toBeDefined()
  })
})
