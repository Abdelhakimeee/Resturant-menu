import 'dotenv/config'
import { z } from 'zod'

// Empty values from .env (e.g. "MONGODB_URI=") count as not set.
const optionalString = (schema: z.ZodString) =>
  z.preprocess((value) => (value === '' ? undefined : value), schema.optional())

const envSchema = z
  .object({
    NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
    PORT: z.coerce.number().int().positive().default(5000),
    // Optional outside production: an in-memory database is used when it is not set.
    MONGODB_URI: optionalString(z.string()),
    CLIENT_ORIGIN: z.string().default('http://localhost:5173'),
    JWT_SECRET: optionalString(z.string().min(32, 'JWT_SECRET must be at least 32 characters')),
    JWT_EXPIRES_IN_HOURS: z.coerce.number().int().positive().default(12),
    // Number of proxies in front of the API (Vercel rewrite + Render = 2).
    TRUST_PROXY: z.coerce.number().int().min(0).default(1),
  })
  .superRefine((data, ctx) => {
    if (data.NODE_ENV !== 'production') return
    for (const key of ['MONGODB_URI', 'JWT_SECRET'] as const) {
      if (!data[key]) ctx.addIssue({ code: 'custom', path: [key], message: `${key} is required in production` })
    }
  })

// Local development only: production must set its own secret (enforced above).
const DEV_JWT_SECRET = 'local-development-secret-not-for-production'

export function parseEnv(source: NodeJS.ProcessEnv) {
  const parsed = envSchema.safeParse(source)
  if (!parsed.success) return { success: false as const, errors: z.flattenError(parsed.error).fieldErrors }

  const data = parsed.data
  return {
    success: true as const,
    env: {
      ...data,
      JWT_SECRET: data.JWT_SECRET ?? DEV_JWT_SECRET,
      clientOrigins: data.CLIENT_ORIGIN.split(',').map((origin) => origin.trim()),
      isProduction: data.NODE_ENV === 'production',
    },
  }
}

const result = parseEnv(process.env)

if (!result.success) {
  console.error('Invalid environment variables:', result.errors)
  process.exit(1)
}

export const env = result.env
