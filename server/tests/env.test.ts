import { describe, expect, it } from 'vitest'
import { parseEnv } from '../src/config/env.js'

describe('parseEnv', () => {
  it('runs locally without a database URL or secret', () => {
    const result = parseEnv({ NODE_ENV: 'development', MONGODB_URI: '', JWT_SECRET: '' })
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.env.MONGODB_URI).toBeUndefined()
      expect(result.env.JWT_SECRET.length).toBeGreaterThanOrEqual(32)
    }
  })

  it('requires a database URL and secret in production', () => {
    const result = parseEnv({ NODE_ENV: 'production' })
    expect(result.success).toBe(false)
    if (!result.success) expect(Object.keys(result.errors).sort()).toEqual(['JWT_SECRET', 'MONGODB_URI'])
  })

  it('rejects a short secret', () => {
    const result = parseEnv({ NODE_ENV: 'production', MONGODB_URI: 'mongodb://db', JWT_SECRET: 'short' })
    expect(result.success).toBe(false)
  })
})
