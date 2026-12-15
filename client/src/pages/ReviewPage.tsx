import { useState } from 'react'
import { ApiError } from '../api/client'
import { submitReview } from '../api/reviews'
import DiscountResult from '../components/review/DiscountResult'
import ReviewForm from '../components/review/ReviewForm'
import Container from '../components/ui/Container'
import PageHeader from '../components/ui/PageHeader'
import { discountConfig } from '../data/discount'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import type { IssuedDiscount, ReviewFormData } from '../types'

function errorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    if (error.code === 'DUPLICATE_CUSTOMER') return 'حصلت سابقاً على كود خصم بهذا الرقم أو البريد الإلكتروني.'
    if (error.code === 'RATE_LIMITED') return 'محاولات كثيرة، المرجو المحاولة بعد قليل.'
    if (error.code === 'VALIDATION_ERROR') return 'بعض المعلومات غير صحيحة، المرجو التحقق منها.'
    if (error.code === 'NETWORK_ERROR') return 'تعذّر الاتصال بالخادم، تحقق من الإنترنت وحاول مجدداً.'
  }
  return 'حدث خطأ، المرجو المحاولة مرة أخرى.'
}

// Reached from the QR code on each table (not linked in the navbar).
export default function ReviewPage() {
  useDocumentTitle('قيّم تجربتك')
  const [result, setResult] = useState<{ discount: IssuedDiscount; rating: number } | null>(null)
  const [submitError, setSubmitError] = useState<string>()
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (data: ReviewFormData) => {
    setSubmitting(true)
    setSubmitError(undefined)
    try {
      const discount = await submitReview(data)
      setResult({ discount, rating: data.rating })
    } catch (error) {
      setSubmitError(errorMessage(error))
    } finally {
      setSubmitting(false)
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
            <ReviewForm onSubmit={handleSubmit} submitError={submitError} submitting={submitting} />
          )}
        </div>
      </Container>
    </>
  )
}
