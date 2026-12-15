import { Router } from 'express'
import { getDiscount, redeem } from '../controllers/discount.controller.js'
import { requireStaff } from '../middleware/auth.js'

// Staff only: verify and redeem codes from the /admin page.
export const discountRoutes = () =>
  Router().use(requireStaff).get('/:code', getDiscount).post('/:code/redeem', redeem)
