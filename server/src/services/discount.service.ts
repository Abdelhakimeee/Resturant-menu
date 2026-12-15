import { DiscountCode } from '../models/DiscountCode.js'
import { HttpError } from '../utils/HttpError.js'

export type CodeStatus = 'valid' | 'used' | 'expired'

type Discount = NonNullable<Awaited<ReturnType<typeof DiscountCode.findOne>>>

export function getStatus(discount: Pick<Discount, 'usedAt' | 'expiresAt'>, now: Date = new Date()): CodeStatus {
  if (discount.usedAt) return 'used'
  if (discount.expiresAt <= now) return 'expired'
  return 'valid'
}

/** Hides the middle of the phone number: staff only need to recognise it. */
const maskPhone = (phone: string) => `${phone.slice(0, 2)}****${phone.slice(-4)}`

export function toStaffView(discount: Discount, now: Date = new Date()) {
  return {
    code: discount.code,
    percent: discount.percent,
    phone: maskPhone(discount.phone),
    expiresAt: discount.expiresAt,
    usedAt: discount.usedAt,
    status: getStatus(discount, now),
  }
}

export async function findDiscount(code: string) {
  const discount = await DiscountCode.findOne({ code })
  if (!discount) throw new HttpError(404, 'CODE_NOT_FOUND', 'Discount code not found')
  return discount
}

/** Marks a code as used. Atomic: a code can never be redeemed twice. */
export async function redeemDiscount(code: string, now: Date = new Date()) {
  const redeemed = await DiscountCode.findOneAndUpdate(
    { code, usedAt: null, expiresAt: { $gt: now } },
    { $set: { usedAt: now } },
    { returnDocument: 'after' },
  )
  if (redeemed) return redeemed

  const existing = await findDiscount(code)
  if (getStatus(existing, now) === 'used') throw new HttpError(409, 'CODE_USED', 'Discount code already used')
  throw new HttpError(410, 'CODE_EXPIRED', 'Discount code expired')
}
