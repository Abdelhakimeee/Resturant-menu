import { z } from 'zod'

// Moroccan numbers: 06XXXXXXXX, 07XXXXXXXX, 05XXXXXXXX or +212 6XXXXXXXX
const PHONE_REGEX = /^(?:\+212|0)[5-7]\d{8}$/

export const createReviewSchema = z.object({
  rating: z.number().int().min(1).max(5),
  comment: z.string().trim().max(500).default(''),
  phone: z
    .string()
    .transform((value) => value.replace(/[\s-]/g, ''))
    .pipe(z.string().regex(PHONE_REGEX, 'Invalid phone number')),
  email: z.string().trim().pipe(z.email('Invalid email')),
  consent: z.literal(true, 'Consent is required'),
})

export type CreateReviewInput = z.infer<typeof createReviewSchema>
