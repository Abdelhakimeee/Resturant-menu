import request from 'supertest'
import { beforeAll, describe, expect, it } from 'vitest'
import { createApp } from '../src/app.js'
import { DiscountCode } from '../src/models/DiscountCode.js'
import { Review } from '../src/models/Review.js'

const app = createApp({ reviewRateLimit: 1000 })
const valid = { rating: 5, comment: 'رائع', phone: '06 12 34 56 78', email: 'Sara@Gmail.com', consent: true }

describe('POST /api/reviews', () => {
  beforeAll(async () => {
    await DiscountCode.init() // make sure unique indexes exist
  })

  it('saves the review and returns a 10% code valid for 7 days', async () => {
    const before = Date.now()
    const res = await request(app).post('/api/reviews').send(valid)

    expect(res.status).toBe(201)
    expect(res.body.discount.code).toMatch(/^DN-[A-Z2-9]{6}$/)
    expect(res.body.discount.percent).toBe(10)
    const days = (new Date(res.body.discount.expiresAt).getTime() - before) / 86_400_000
    expect(days).toBeGreaterThan(6.99)
    expect(days).toBeLessThan(7.01)

    const saved = await DiscountCode.findOne({ code: res.body.discount.code })
    expect(saved?.phone).toBe('0612345678')
    expect(saved?.email).toBe('sara@gmail.com')
    expect(await Review.countDocuments()).toBe(1)
  })

  it('rejects invalid input with field errors', async () => {
    const res = await request(app)
      .post('/api/reviews')
      .send({ rating: 9, phone: '123', email: 'nope', consent: false })

    expect(res.status).toBe(400)
    expect(res.body.error.code).toBe('VALIDATION_ERROR')
    expect(Object.keys(res.body.error.fields).sort()).toEqual(['consent', 'email', 'phone', 'rating'])
    expect(await Review.countDocuments()).toBe(0)
  })

  it('gives only one code per phone or email', async () => {
    await request(app).post('/api/reviews').send(valid).expect(201)

    const samePhone = await request(app)
      .post('/api/reviews')
      .send({ ...valid, phone: '+212612345678', email: 'other@gmail.com' })
    const sameEmail = await request(app)
      .post('/api/reviews')
      .send({ ...valid, phone: '0700000000', email: 'sara@gmail.com' })

    expect(samePhone.status).toBe(409)
    expect(sameEmail.status).toBe(409)
    expect(samePhone.body.error.code).toBe('DUPLICATE_CUSTOMER')
    expect(await DiscountCode.countDocuments()).toBe(1)
  })

  it('rate limits too many submissions', async () => {
    const limited = createApp({ reviewRateLimit: 2 })
    await request(limited).post('/api/reviews').send({}).expect(400)
    await request(limited).post('/api/reviews').send({}).expect(400)
    const res = await request(limited).post('/api/reviews').send({})
    expect(res.status).toBe(429)
    expect(res.body.error.code).toBe('RATE_LIMITED')
  })

  it('rejects malformed JSON', async () => {
    const res = await request(app).post('/api/reviews').set('Content-Type', 'application/json').send('{bad')
    expect(res.status).toBe(400)
    expect(res.body.error.code).toBe('INVALID_JSON')
  })
})
