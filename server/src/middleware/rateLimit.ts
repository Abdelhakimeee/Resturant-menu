import { rateLimit } from 'express-rate-limit'

/** Limits review submissions per IP to slow down abuse of the discount. */
export const reviewRateLimit = (limit = 5) =>
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { error: { code: 'RATE_LIMITED', message: 'Too many attempts, try again later' } },
  })

/** Slows down password guessing on the staff login. */
export const loginRateLimit = (limit = 10) =>
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    skipSuccessfulRequests: true,
    message: { error: { code: 'RATE_LIMITED', message: 'Too many login attempts, try again later' } },
  })
