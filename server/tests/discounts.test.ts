import request from 'supertest'
import { beforeEach, describe, expect, it } from 'vitest'
import { createApp } from '../src/app.js'
import { DiscountCode } from '../src/models/DiscountCode.js'
import { loginAsStaff } from './helpers.js'

const app = createApp({ reviewRateLimit: 1000, loginRateLimit: 1000 })
const review = { rating: 4, comment: '', phone: '0612345678', email: 'sara@gmail.com', consent: true }

async function issueCode(): Promise<string> {
  const res = await request(app).post('/api/reviews').send(review)
  return res.body.discount.code
}

describe('discount codes (staff)', () => {
  let cookie: string

  beforeEach(async () => {
    cookie = await loginAsStaff(app)
  })

  it('rejects unauthenticated requests', async () => {
    const code = await issueCode()
    expect((await request(app).get(`/api/discounts/${code}`)).status).toBe(401)
    expect((await request(app).post(`/api/discounts/${code}/redeem`)).status).toBe(401)
    expect((await DiscountCode.findOne({ code }))?.usedAt).toBeNull()
  })

  it('shows a valid code with a masked phone', async () => {
    const code = await issueCode()
    const res = await request(app).get(`/api/discounts/${code.toLowerCase()}`).set('Cookie', cookie)

    expect(res.status).toBe(200)
    expect(res.body.discount).toMatchObject({ code, percent: 10, status: 'valid', phone: '06****5678', usedAt: null })
  })

  it('redeems a code only once', async () => {
    const code = await issueCode()
    const first = await request(app).post(`/api/discounts/${code}/redeem`).set('Cookie', cookie)
    expect(first.status).toBe(200)
    expect(first.body.discount.status).toBe('used')

    const second = await request(app).post(`/api/discounts/${code}/redeem`).set('Cookie', cookie)
    expect(second.status).toBe(409)
    expect(second.body.error.code).toBe('CODE_USED')
  })

  it('refuses an expired code', async () => {
    const code = await issueCode()
    await DiscountCode.updateOne({ code }, { expiresAt: new Date(Date.now() - 1000) })

    const view = await request(app).get(`/api/discounts/${code}`).set('Cookie', cookie)
    expect(view.body.discount.status).toBe('expired')

    const redeem = await request(app).post(`/api/discounts/${code}/redeem`).set('Cookie', cookie)
    expect(redeem.status).toBe(410)
    expect(redeem.body.error.code).toBe('CODE_EXPIRED')
    expect((await DiscountCode.findOne({ code }))?.usedAt).toBeNull()
  })

  it('returns 404 for unknown codes and 400 for malformed ones', async () => {
    expect((await request(app).get('/api/discounts/DN-ZZZZZZ').set('Cookie', cookie)).status).toBe(404)
    expect((await request(app).get('/api/discounts/hello').set('Cookie', cookie)).status).toBe(400)
  })
})
