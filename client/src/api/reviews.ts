import type { IssuedDiscount, ReviewFormData } from '../types'
import { apiFetch } from './client'

export async function submitReview(data: ReviewFormData): Promise<IssuedDiscount> {
  const { discount } = await apiFetch<{ discount: IssuedDiscount }>('/api/reviews', {
    method: 'POST',
    body: JSON.stringify(data),
  })
  return discount
}
