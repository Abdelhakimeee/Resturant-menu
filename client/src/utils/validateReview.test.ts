import { describe, expect, it } from 'vitest'
import { validateReview } from './validateReview'

const valid = { rating: 5, comment: 'رائع', phone: '0612345678', email: 'sara@gmail.com', consent: true }

describe('validateReview', () => {
  it('accepts a valid review', () => {
    expect(validateReview(valid)).toEqual({})
  })

  it('accepts an empty comment and +212 phone', () => {
    expect(validateReview({ ...valid, comment: '', phone: '+212 712345678' })).toEqual({})
  })

  it('requires a rating, phone, email and consent', () => {
    const errors = validateReview({ rating: 0, comment: '', phone: '', email: '', consent: false })
    expect(Object.keys(errors).sort()).toEqual(['consent', 'email', 'phone', 'rating'])
  })

  it('rejects invalid email and long comments', () => {
    const errors = validateReview({ ...valid, email: 'sara@gmail', comment: 'a'.repeat(501) })
    expect(errors.email).toBeDefined()
    expect(errors.comment).toBeDefined()
  })
})
