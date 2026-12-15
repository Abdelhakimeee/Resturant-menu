import { Router } from 'express'
import { createReview } from '../controllers/review.controller.js'
import { reviewRateLimit } from '../middleware/rateLimit.js'
import { validateBody } from '../middleware/validate.js'
import { createReviewSchema } from '../validators/review.schema.js'

export const reviewRoutes = (rateLimitPerWindow?: number) =>
  Router().post('/', reviewRateLimit(rateLimitPerWindow), validateBody(createReviewSchema), createReview)
