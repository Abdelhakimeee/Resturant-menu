import { z } from 'zod'

export const codeParamSchema = z.object({
  code: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^DN-[A-Z2-9]{6}$/, 'Invalid code format'),
})
