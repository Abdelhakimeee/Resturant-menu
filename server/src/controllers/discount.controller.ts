import type { RequestHandler } from 'express'
import { findDiscount, redeemDiscount, toStaffView } from '../services/discount.service.js'
import { codeParamSchema } from '../validators/discount.schema.js'

export const getDiscount: RequestHandler = async (req, res) => {
  const { code } = codeParamSchema.parse(req.params)
  res.json({ discount: toStaffView(await findDiscount(code)) })
}

export const redeem: RequestHandler = async (req, res) => {
  const { code } = codeParamSchema.parse(req.params)
  res.json({ discount: toStaffView(await redeemDiscount(code)) })
}
