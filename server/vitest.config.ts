import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'node',
    setupFiles: ['./tests/setup.ts'],
    hookTimeout: 60_000,
    // One in-memory MongoDB per test file; run files one after another.
    fileParallelism: false,
    env: {
      NODE_ENV: 'test',
      MONGODB_URI: 'mongodb://in-memory',
      JWT_SECRET: 'test-secret-that-is-long-enough-123',
    },
  },
})
