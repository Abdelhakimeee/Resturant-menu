import type { RequestHandler } from 'express'
import { AUTH_COOKIE, authCookieOptions } from '../middleware/auth.js'
import { login } from '../services/auth.service.js'

export const loginStaff: RequestHandler = async (req, res) => {
  const { token, staff } = await login(req.body)
  res.cookie(AUTH_COOKIE, token, authCookieOptions())
  res.json({ staff })
}

export const logoutStaff: RequestHandler = (_req, res) => {
  const { maxAge: _maxAge, ...options } = authCookieOptions()
  res.clearCookie(AUTH_COOKIE, options)
  res.status(204).end()
}

export const currentStaff: RequestHandler = (req, res) => {
  res.json({ staff: { id: req.staff?.sub, name: req.staff?.name } })
}
