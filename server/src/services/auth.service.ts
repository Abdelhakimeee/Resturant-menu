import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { env } from '../config/env.js'
import { Staff } from '../models/Staff.js'
import { HttpError } from '../utils/HttpError.js'
import type { LoginInput } from '../validators/auth.schema.js'

const BCRYPT_ROUNDS = 12
// Compared against when the email is unknown, so both cases take the same time.
const DUMMY_HASH = bcrypt.hashSync('dummy-password', BCRYPT_ROUNDS)

export interface StaffTokenPayload {
  sub: string
  name: string
}

export const hashPassword = (password: string) => bcrypt.hash(password, BCRYPT_ROUNDS)

export async function createStaff(name: string, email: string, password: string) {
  if (password.length < 10) throw new HttpError(400, 'WEAK_PASSWORD', 'Password must be at least 10 characters')
  return Staff.create({ name, email, passwordHash: await hashPassword(password) })
}

export async function login({ email, password }: LoginInput) {
  const staff = await Staff.findOne({ email })
  const valid = await bcrypt.compare(password, staff?.passwordHash ?? DUMMY_HASH)
  if (!staff || !valid) throw new HttpError(401, 'INVALID_CREDENTIALS', 'Wrong email or password')

  const payload: StaffTokenPayload = { sub: staff.id, name: staff.name }
  const token = jwt.sign(payload, env.JWT_SECRET, { expiresIn: `${env.JWT_EXPIRES_IN_HOURS}h` })
  return { token, staff: { id: staff.id, name: staff.name, email: staff.email } }
}

export function verifyToken(token: string): StaffTokenPayload {
  try {
    return jwt.verify(token, env.JWT_SECRET) as StaffTokenPayload
  } catch {
    throw new HttpError(401, 'UNAUTHENTICATED', 'Please log in')
  }
}
