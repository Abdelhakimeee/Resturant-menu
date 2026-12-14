import { useState } from 'react'
import ReservationForm from '../components/reservation/ReservationForm'
import ReservationSuccess from '../components/reservation/ReservationSuccess'
import Container from '../components/ui/Container'
import PageHeader from '../components/ui/PageHeader'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import type { ReservationData } from '../types'

export default function ReservationPage() {
  useDocumentTitle('احجز طاولة')
  const [reservation, setReservation] = useState<ReservationData | null>(null)

  return (
    <>
      <PageHeader title="احجز طاولة" subtitle="املأ المعلومات وسنتواصل معك لتأكيد الحجز." />
      <Container className="py-10 sm:py-14">
        <div className="mx-auto max-w-xl rounded-3xl bg-white p-6 shadow-sm ring-1 ring-brand-100 sm:p-10">
          {reservation ? (
            <ReservationSuccess reservation={reservation} onReset={() => setReservation(null)} />
          ) : (
            <ReservationForm onSuccess={setReservation} />
          )}
        </div>
      </Container>
    </>
  )
}
