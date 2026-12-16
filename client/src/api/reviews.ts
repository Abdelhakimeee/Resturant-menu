import type { IssuedDiscount, ReviewFormData } from '../types'
import { apiFetch } from './client'
import { isDemoMode, submitDemoReview } from './demo'

export async function submitReview(data: ReviewFormData): Promise<IssuedDiscount> {
  if (isDemoMode()) return submitDemoReview(data)

  const { discount } = await apiFetch<{ discount: IssuedDiscount }>('/api/reviews', {
    method: 'POST',
    body: JSON.stringify(data),
  })
  return discount
}
