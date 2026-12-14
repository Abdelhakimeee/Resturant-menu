import { openingHours } from '../../data/restaurant'

export default function OpeningHours() {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-brand-100 sm:p-8">
      <h3 className="mb-5 text-xl font-bold text-brand-700">أوقات العمل</h3>
      <ul className="divide-y divide-brand-100">
        {openingHours.map((slot) => (
          <li key={slot.days} className="flex items-center justify-between py-3">
            <span className="font-medium">{slot.days}</span>
            <span dir="ltr" className="font-bold text-brand-600">
              {slot.hours}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
