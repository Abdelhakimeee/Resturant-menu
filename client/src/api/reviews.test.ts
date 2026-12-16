import { afterEach, describe, expect, it, vi } from 'vitest'
import { submitReview } from './reviews'

const review = { rating: 4, comment: '', phone: '0612345678', email: 'sara@gmail.com', consent: true }

describe('submitReview', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
    localStorage.clear()
  })

  it('does not call the API in demo mode', async () => {
    vi.stubEnv('VITE_DEMO_MODE', 'true')
    const fetchSpy = vi.fn()
    vi.stubGlobal('fetch', fetchSpy)

    const discount = await submitReview(review)
    expect(discount.code).toMatch(/^DN-/)
    expect(fetchSpy).not.toHaveBeenCalled()
  })

  it('posts to the API otherwise', async () => {
    const discount = { code: 'DN-7KQ2XM', percent: 10, expiresAt: '2026-12-22T10:00:00.000Z' }
    const fetchSpy = vi.fn().mockResolvedValue(new Response(JSON.stringify({ discount }), { status: 201 }))
    vi.stubGlobal('fetch', fetchSpy)

    await expect(submitReview(review)).resolves.toEqual(discount)
    expect(fetchSpy).toHaveBeenCalledWith('/api/reviews', expect.objectContaining({ method: 'POST' }))
  })
})
