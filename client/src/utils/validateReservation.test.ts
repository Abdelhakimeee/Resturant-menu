import { describe, expect, it } from 'vitest'
import { validateReservation } from './validateReservation'

const now = new Date('2026-12-14T10:00:00')
const valid = { name: 'Youssef', phone: '0612345678', date: '2026-12-20', time: '20:00', guests: 4 }

describe('validateReservation', () => {
  it('accepts a valid reservation', () => {
    expect(validateReservation(valid, now)).toEqual({})
  })

  it('accepts the +212 phone format', () => {
    expect(validateReservation({ ...valid, phone: '+212 612345678' }, now)).toEqual({})
  })

  it('rejects empty and invalid fields', () => {
    const errors = validateReservation({ name: ' ', phone: '123', date: '', time: '', guests: 0 }, now)
    expect(Object.keys(errors).sort()).toEqual(['date', 'guests', 'name', 'phone', 'time'])
  })

  it('rejects a past date', () => {
    expect(validateReservation({ ...valid, date: '2026-12-13' }, now).date).toBeDefined()
  })

  it('rejects a time outside opening hours', () => {
    expect(validateReservation({ ...valid, time: '09:00' }, now).time).toBeDefined()
  })

  it('rejects too many guests', () => {
    expect(validateReservation({ ...valid, guests: 21 }, now).guests).toBeDefined()
  })
})
