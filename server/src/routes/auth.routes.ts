import { Router } from 'express'
import { currentStaff, loginStaff, logoutStaff } from '../controllers/auth.controller.js'
import { requireStaff } from '../middleware/auth.js'
import { loginRateLimit } from '../middleware/rateLimit.js'
import { validateBody } from '../middleware/validate.js'
import { loginSchema } from '../validators/auth.schema.js'

export const authRoutes = (loginLimit?: number) =>
  Router()
    .post('/login', loginRateLimit(loginLimit), validateBody(loginSchema), loginStaff)
    .post('/logout', logoutStaff)
    .get('/me', requireStaff, currentStaff)
