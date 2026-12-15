import { mongo } from 'mongoose'
import { discountConfig } from '../config/discount.js'
import { DiscountCode } from '../models/DiscountCode.js'
import { Review } from '../models/Review.js'
import { generateCode } from '../utils/generateCode.js'
import { HttpError } from '../utils/HttpError.js'
import { normalizeEmail, normalizePhone } from '../utils/normalize.js'
import type { CreateReviewInput } from '../validators/review.schema.js'

const DAY_MS = 24 * 60 * 60 * 1000
const MAX_CODE_ATTEMPTS = 5

const duplicateCustomer = () =>
  new HttpError(409, 'DUPLICATE_CUSTOMER', 'A discount code already exists for this phone or email')

function isDuplicateKey(error: unknown): error is mongo.MongoServerError {
  return error instanceof mongo.MongoServerError && error.code === 11000
}

/** Saves the review and gives the customer one single-use discount code. */
export async function createReviewWithDiscount(input: CreateReviewInput, now: Date = new Date()) {
  const phone = normalizePhone(input.phone)
  const email = normalizeEmail(input.email)

  if (await DiscountCode.exists({ $or: [{ phone }, { email }] })) throw duplicateCustomer()

  const expiresAt = new Date(now.getTime() + discountConfig.validityDays * DAY_MS)

  for (let attempt = 0; attempt < MAX_CODE_ATTEMPTS; attempt++) {
    try {
      const discount = await DiscountCode.create({
        code: generateCode(),
        percent: discountConfig.percent,
        phone,
        email,
        expiresAt,
      })
      await Review.create({ rating: input.rating, comment: input.comment, phone, email, discountCode: discount._id })
      return discount
    } catch (error) {
      if (!isDuplicateKey(error)) throw error
      // Unique index on phone/email: a parallel request won the race.
      if (!('code' in (error.keyPattern ?? {}))) throw duplicateCustomer()
      // Otherwise the random code collided: try a new one.
    }
  }

  throw new HttpError(500, 'CODE_GENERATION_FAILED', 'Could not generate a unique code')
}
