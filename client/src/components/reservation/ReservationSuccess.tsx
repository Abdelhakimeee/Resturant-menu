import type { ReservationData } from '../../types'

interface ReservationSuccessProps {
  reservation: ReservationData
  onReset: () => void
}

export default function ReservationSuccess({ reservation, onReset }: ReservationSuccessProps) {
  return (
    <div role="status" className="text-center">
      <p className="text-5xl" aria-hidden="true">
        ✅
      </p>
      <h2 className="mt-4 text-2xl font-extrabold text-mint">تم استلام طلب الحجز</h2>
      <p className="mt-3 leading-loose text-stone-700">
        شكراً {reservation.name}! حجزك لـ {reservation.guests} أشخاص يوم{' '}
        <span dir="ltr">{reservation.date}</span> على الساعة <span dir="ltr">{reservation.time}</span>.
        <br />
        سنتصل بك على الرقم <span dir="ltr">{reservation.phone}</span> لتأكيد الحجز.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 rounded-full border-2 border-brand-600 px-6 py-2 font-bold text-brand-600 hover:bg-brand-600 hover:text-white"
      >
        حجز جديد
      </button>
    </div>
  )
}
