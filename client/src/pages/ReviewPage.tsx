import { useState } from 'react'
import DiscountResult from '../components/review/DiscountResult'
import ReviewForm from '../components/review/ReviewForm'
import Container from '../components/ui/Container'
import PageHeader from '../components/ui/PageHeader'
import { discountConfig } from '../data/discount'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { createDiscount, DuplicateDiscountError } from '../services/discountService'
import type { DiscountCode, ReviewFormData } from '../types'

// Reached from the QR code on each table (not linked in the navbar).
export default function ReviewPage() {
  useDocumentTitle('قيّم تجربتك')
  const [result, setResult] = useState<{ discount: DiscountCode; rating: number } | null>(null)
  const [submitError, setSubmitError] = useState<string>()

  const handleSubmit = (data: ReviewFormData) => {
    try {
      // TODO: send the review to the API once the backend exists.
      const discount = createDiscount(data)
      setSubmitError(undefined)
      setResult({ discount, rating: data.rating })
    } catch (error) {
      setSubmitError(
        error instanceof DuplicateDiscountError
          ? 'حصلت سابقاً على كود خصم بهذا الرقم أو البريد الإلكتروني.'
          : 'حدث خطأ، المرجو المحاولة مرة أخرى.',
      )
    }
  }

  return (
    <>
      <PageHeader
        title="قيّم تجربتك"
        subtitle={`شاركنا رأيك واحصل على خصم ${discountConfig.percent}% على زيارتك القادمة.`}
      />
      <Container className="py-10 sm:py-14">
        <div className="mx-auto max-w-xl rounded-3xl bg-white p-6 shadow-sm ring-1 ring-brand-100 sm:p-10">
          {result ? (
            <DiscountResult discount={result.discount} rating={result.rating} />
          ) : (
            <ReviewForm onSubmit={handleSubmit} submitError={submitError} />
          )}
        </div>
      </Container>
    </>
  )
}
