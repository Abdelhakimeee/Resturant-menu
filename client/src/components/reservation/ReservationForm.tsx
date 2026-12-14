import { useState, type ChangeEvent, type FormEvent } from 'react'
import { reservationHours } from '../../data/restaurant'
import type { ReservationData } from '../../types'
import {
  MAX_GUESTS,
  todayISO,
  validateReservation,
  type ReservationErrors,
} from '../../utils/validateReservation'
import FormField from './FormField'

const initialData: ReservationData = { name: '', phone: '', date: '', time: '', guests: 2 }

interface ReservationFormProps {
  onSuccess: (data: ReservationData) => void
}

export default function ReservationForm({ onSuccess }: ReservationFormProps) {
  const [data, setData] = useState<ReservationData>(initialData)
  const [errors, setErrors] = useState<ReservationErrors>({})

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target
    setData((prev) => ({ ...prev, [name]: name === 'guests' ? Number(value) : value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const validationErrors = validateReservation(data)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length === 0) {
      // TODO: send to the API (POST /api/reservations) once the backend is ready.
      onSuccess({ ...data, name: data.name.trim() })
      setData(initialData)
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      <FormField
        label="الاسم الكامل"
        name="name"
        autoComplete="name"
        value={data.name}
        onChange={handleChange}
        error={errors.name}
        className="sm:col-span-2"
      />
      <FormField
        label="رقم الهاتف"
        name="phone"
        type="tel"
        dir="ltr"
        inputMode="tel"
        autoComplete="tel"
        placeholder="06XXXXXXXX"
        value={data.phone}
        onChange={handleChange}
        error={errors.phone}
        className="sm:col-span-2"
      />
      <FormField
        label="التاريخ"
        name="date"
        type="date"
        min={todayISO()}
        value={data.date}
        onChange={handleChange}
        error={errors.date}
      />
      <FormField
        label="الساعة"
        name="time"
        type="time"
        min={reservationHours.open}
        max={reservationHours.close}
        value={data.time}
        onChange={handleChange}
        error={errors.time}
      />
      <FormField
        label="عدد الأشخاص"
        name="guests"
        type="number"
        min={1}
        max={MAX_GUESTS}
        value={data.guests}
        onChange={handleChange}
        error={errors.guests}
        className="sm:col-span-2"
      />
      <button
        type="submit"
        className="rounded-full bg-brand-600 px-6 py-3 font-bold text-white transition-colors hover:bg-brand-700 sm:col-span-2"
      >
        تأكيد الحجز
      </button>
    </form>
  )
}
