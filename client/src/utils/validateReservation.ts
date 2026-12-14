import { reservationHours } from '../data/restaurant'
import type { ReservationData } from '../types'

export type ReservationErrors = Partial<Record<keyof ReservationData, string>>

export const MAX_GUESTS = 20

// Moroccan mobile/landline: 06XXXXXXXX, 07XXXXXXXX, 05XXXXXXXX or +212 6XXXXXXXX
const PHONE_REGEX = /^(?:\+212|0)[5-7]\d{8}$/

export function todayISO(now: Date = new Date()): string {
  const offset = now.getTimezoneOffset() * 60_000
  return new Date(now.getTime() - offset).toISOString().slice(0, 10)
}

export function validateReservation(
  data: ReservationData,
  now: Date = new Date(),
): ReservationErrors {
  const errors: ReservationErrors = {}

  if (data.name.trim().length < 2) {
    errors.name = 'المرجو إدخال الاسم الكامل.'
  }

  if (!PHONE_REGEX.test(data.phone.replace(/[\s-]/g, ''))) {
    errors.phone = 'رقم الهاتف غير صحيح (مثال: 0612345678).'
  }

  if (!data.date) {
    errors.date = 'المرجو اختيار التاريخ.'
  } else if (data.date < todayISO(now)) {
    errors.date = 'لا يمكن الحجز في تاريخ سابق.'
  }

  if (!data.time) {
    errors.time = 'المرجو اختيار الساعة.'
  } else if (data.time < reservationHours.open || data.time > reservationHours.close) {
    errors.time = `الحجز متاح من ${reservationHours.open} إلى ${reservationHours.close}.`
  }

  if (!Number.isInteger(data.guests) || data.guests < 1 || data.guests > MAX_GUESTS) {
    errors.guests = `عدد الأشخاص من 1 إلى ${MAX_GUESTS}.`
  }

  return errors
}
