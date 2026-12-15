import { model, Schema, type InferSchemaType } from 'mongoose'

const discountCodeSchema = new Schema(
  {
    code: { type: String, required: true, unique: true },
    percent: { type: Number, required: true, min: 1, max: 100 },
    // One code per customer: unique phone and unique email.
    phone: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    expiresAt: { type: Date, required: true },
    usedAt: { type: Date, default: null },
  },
  { timestamps: true },
)

export type DiscountCodeDoc = InferSchemaType<typeof discountCodeSchema>
export const DiscountCode = model('DiscountCode', discountCodeSchema)
