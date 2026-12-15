import request from 'supertest'
import type { Express } from 'express'
import { createStaff } from '../src/services/auth.service.js'

export const STAFF = { name: 'Amina', email: 'staff@darnakha.ma', password: 'correct-horse-battery' }

/** Creates a staff account and returns its login cookie. */
export async function loginAsStaff(app: Express): Promise<string> {
  await createStaff(STAFF.name, STAFF.email, STAFF.password)
  const res = await request(app).post('/api/auth/login').send({ email: STAFF.email, password: STAFF.password })
  const cookie = res.headers['set-cookie']?.[0]
  if (!cookie) throw new Error('No auth cookie')
  return cookie
}
