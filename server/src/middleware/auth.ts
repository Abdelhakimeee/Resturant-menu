import type { CookieOptions, RequestHandler } from 'express'
import { env } from '../config/env.js'
import { verifyToken, type StaffTokenPayload } from '../services/auth.service.js'
import { HttpError } from '../utils/HttpError.js'

export const AUTH_COOKIE = 'staff_token'

export const authCookieOptions = (): CookieOptions => ({
  httpOnly: true,
  secure: env.isProduction,
  // The frontend calls the API through a same-origin proxy (Vite in dev, Vercel rewrite in prod).
  sameSite: 'lax',
  path: '/api',
  maxAge: env.JWT_EXPIRES_IN_HOURS * 60 * 60 * 1000,
})

declare module 'express-serve-static-core' {
  interface Request {
    staff?: StaffTokenPayload
  }
}

/** Allows the request only for a logged-in staff member. */
export const requireStaff: RequestHandler = (req, _res, next) => {
  const token = req.cookies?.[AUTH_COOKIE]
  if (!token) return next(new HttpError(401, 'UNAUTHENTICATED', 'Please log in'))
  req.staff = verifyToken(token)
  next()
}
