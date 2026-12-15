import { model, Schema, type InferSchemaType } from 'mongoose'

const reviewSchema = new Schema(
  {
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, default: '', maxlength: 500 },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    discountCode: { type: Schema.Types.ObjectId, ref: 'DiscountCode', required: true },
  },
  { timestamps: true },
)

export type ReviewDoc = InferSchemaType<typeof reviewSchema>
export const Review = model('Review', reviewSchema)
