import request from 'supertest'
import { describe, expect, it } from 'vitest'
import { createApp } from '../src/app.js'
import { Staff } from '../src/models/Staff.js'
import { createStaff } from '../src/services/auth.service.js'
import { loginAsStaff, STAFF } from './helpers.js'

const app = createApp({ loginRateLimit: 1000 })

describe('staff auth', () => {
  it('stores a bcrypt hash, never the password', async () => {
    await createStaff(STAFF.name, STAFF.email, STAFF.password)
    const staff = await Staff.findOne({ email: STAFF.email })
    expect(staff?.passwordHash).toMatch(/^\$2[aby]\$12\$/)
    expect(staff?.passwordHash).not.toContain(STAFF.password)
  })

  it('logs in with an httpOnly cookie and returns the staff member', async () => {
    const cookie = await loginAsStaff(app)
    expect(cookie).toMatch(/staff_token=/)
    expect(cookie).toMatch(/HttpOnly/i)

    const me = await request(app).get('/api/auth/me').set('Cookie', cookie)
    expect(me.status).toBe(200)
    expect(me.body.staff.name).toBe(STAFF.name)
  })

  it('rejects a wrong password and an unknown email the same way', async () => {
    await createStaff(STAFF.name, STAFF.email, STAFF.password)
    const wrong = await request(app).post('/api/auth/login').send({ email: STAFF.email, password: 'nope-nope-nope' })
    const unknown = await request(app).post('/api/auth/login').send({ email: 'x@y.ma', password: 'nope-nope-nope' })

    expect(wrong.status).toBe(401)
    expect(unknown.status).toBe(401)
    expect(wrong.body).toEqual(unknown.body)
    expect(wrong.headers['set-cookie']).toBeUndefined()
  })

  it('rejects /me without a valid cookie', async () => {
    expect((await request(app).get('/api/auth/me')).status).toBe(401)
    expect((await request(app).get('/api/auth/me').set('Cookie', 'staff_token=forged')).status).toBe(401)
  })

  it('logs out by clearing the cookie', async () => {
    const res = await request(app).post('/api/auth/logout')
    expect(res.status).toBe(204)
    expect(res.headers['set-cookie']?.[0]).toMatch(/staff_token=;/)
  })

  it('rate limits repeated failed logins', async () => {
    const limited = createApp({ loginRateLimit: 2 })
    const attempt = () => request(limited).post('/api/auth/login').send({ email: 'a@b.ma', password: 'wrong-password' })
    await attempt()
    await attempt()
    expect((await attempt()).status).toBe(429)
  })

  it('refuses weak passwords', async () => {
    await expect(createStaff('A', 'a@b.ma', 'short')).rejects.toThrow(/at least 10/)
  })
})
