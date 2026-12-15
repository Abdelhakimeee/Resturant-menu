/**
 * Creates a staff account for the /admin page.
 * Usage: npm run create-staff -- "Name" email@example.com "a-strong-password"
 */
import { connectDb, disconnectDb } from '../src/config/db.js'
import { env } from '../src/config/env.js'
import { createStaff } from '../src/services/auth.service.js'

const [name, email, password] = process.argv.slice(2)

if (!name || !email || !password) {
  console.error('Usage: npm run create-staff -- "Name" email@example.com "a-strong-password"')
  process.exit(1)
}

if (!env.MONGODB_URI) {
  console.error('Set MONGODB_URI in .env first. The in-memory dev database already has a demo staff account.')
  process.exit(1)
}

await connectDb(env.MONGODB_URI)
try {
  const staff = await createStaff(name, email, password)
  console.log(`Staff account created: ${staff.email}`)
} catch (error) {
  console.error('Could not create staff account:', error instanceof Error ? error.message : error)
  process.exitCode = 1
} finally {
  await disconnectDb()
}
