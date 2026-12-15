import { createApp } from './app.js'
import { connectDb, disconnectDb } from './config/db.js'
import { env } from './config/env.js'
import { DEMO_STAFF, startMemoryDb } from './config/memoryDb.js'
import { createStaff } from './services/auth.service.js'

async function connectDatabase() {
  if (env.MONGODB_URI) {
    await connectDb(env.MONGODB_URI)
    return undefined
  }

  const memoryDb = await startMemoryDb()
  await connectDb(memoryDb.uri)
  await createStaff(DEMO_STAFF.name, DEMO_STAFF.email, DEMO_STAFF.password)
  console.log('MONGODB_URI not set: using an in-memory database (data resets on restart)')
  console.log(`Demo staff login: ${DEMO_STAFF.email} / ${DEMO_STAFF.password}`)
  return memoryDb
}

const memoryDb = await connectDatabase()

const server = createApp().listen(env.PORT, () => {
  console.log(`API listening on http://localhost:${env.PORT}`)
})

async function shutdown() {
  server.close()
  await disconnectDb()
  await memoryDb?.stop()
  process.exit(0)
}

process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
