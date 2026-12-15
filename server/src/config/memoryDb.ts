/**
 * Local development without installing MongoDB.
 * Used only when MONGODB_URI is not set (never in production). Data resets on restart.
 */
export const DEMO_STAFF = { name: 'Demo Staff', email: 'staff@darnakha.local', password: 'demo-password' }

export async function startMemoryDb() {
  // Dev dependency, loaded only when needed. Downloads MongoDB once on first run.
  const { MongoMemoryServer } = await import('mongodb-memory-server-core')
  const mongo = await MongoMemoryServer.create()
  return { uri: mongo.getUri('dar-nakha'), stop: () => mongo.stop() }
}
