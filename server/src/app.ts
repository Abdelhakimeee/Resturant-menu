import cookieParser from 'cookie-parser'
import cors from 'cors'
import express from 'express'
import helmet from 'helmet'
import { env } from './config/env.js'
import { errorHandler, notFound } from './middleware/errorHandler.js'
import { authRoutes } from './routes/auth.routes.js'
import { discountRoutes } from './routes/discount.routes.js'
import { reviewRoutes } from './routes/review.routes.js'

interface AppOptions {
  reviewRateLimit?: number
  loginRateLimit?: number
}

export function createApp(options: AppOptions = {}) {
  const app = express()

  // Behind proxies in production: needed for correct client IPs (rate limiting).
  if (env.isProduction) app.set('trust proxy', env.TRUST_PROXY)

  app.use(helmet())
  app.use(cors({ origin: env.clientOrigins, credentials: true }))
  app.use(express.json({ limit: '10kb' }))
  app.use(cookieParser())

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' })
  })
  app.use('/api/reviews', reviewRoutes(options.reviewRateLimit))
  app.use('/api/auth', authRoutes(options.loginRateLimit))
  app.use('/api/discounts', discountRoutes())

  app.use(notFound)
  app.use(errorHandler)
  return app
}
