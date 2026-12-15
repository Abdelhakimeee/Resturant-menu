import type { RequestHandler } from 'express'
import { createReviewWithDiscount } from '../services/review.service.js'

export const createReview: RequestHandler = async (req, res) => {
  const discount = await createReviewWithDiscount(req.body)
  res.status(201).json({
    discount: { code: discount.code, percent: discount.percent, expiresAt: discount.expiresAt },
  })
}
