import { useState, type ChangeEvent, type FormEvent } from 'react'
import type { ReviewFormData } from '../../types'
import { MAX_COMMENT_LENGTH, validateReview, type ReviewErrors } from '../../utils/validateReview'
import FieldError from '../ui/FieldError'
import FormField from '../ui/FormField'
import { inputClass } from '../ui/formStyles'
import StarRating from './StarRating'

const initialData: ReviewFormData = { rating: 5, comment: '', phone: '', email: '', consent: false }

interface ReviewFormProps {
  onSubmit: (data: ReviewFormData) => void
  submitError?: string
  submitting?: boolean
}

export default function ReviewForm({ onSubmit, submitError, submitting = false }: ReviewFormProps) {
  const [data, setData] = useState<ReviewFormData>(initialData)
  const [errors, setErrors] = useState<ReviewErrors>({})

  const update = <K extends keyof ReviewFormData>(key: K, value: ReviewFormData[K]) => {
    setData((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const name = event.target.name as 'comment' | 'phone' | 'email'
    update(name, event.target.value)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const validationErrors = validateReview(data)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length === 0) {
      onSubmit({ ...data, comment: data.comment.trim() })
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="grid gap-5">
      <StarRating value={data.rating} onChange={(value) => update('rating', value)} error={errors.rating} />

      <div>
        <label htmlFor="comment" className="mb-1 block font-medium">
          تعليقك <span className="text-sm text-stone-500">(اختياري)</span>
        </label>
        <textarea
          id="comment"
          name="comment"
          rows={4}
          maxLength={MAX_COMMENT_LENGTH}
          value={data.comment}
          onChange={handleChange}
          aria-invalid={Boolean(errors.comment)}
          aria-describedby={errors.comment ? 'comment-error' : undefined}
          className={inputClass(errors.comment)}
        />
        <FieldError id="comment-error" error={errors.comment} />
      </div>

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
      />
      <FormField
        label="البريد الإلكتروني"
        name="email"
        type="email"
        dir="ltr"
        autoComplete="email"
        placeholder="name@gmail.com"
        value={data.email}
        onChange={handleChange}
        error={errors.email}
      />

      <div>
        <label className="flex items-start gap-3 text-sm leading-relaxed text-stone-700">
          <input
            type="checkbox"
            name="consent"
            checked={data.consent}
            onChange={(event) => update('consent', event.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? 'consent-error' : undefined}
            className="mt-1 h-4 w-4 shrink-0 accent-brand-600"
          />
          <span>
            أوافق على استعمال رقم هاتفي وبريدي الإلكتروني فقط لإرسال كود الخصم والتحقق منه. لن نشاركهما مع أي جهة.
          </span>
        </label>
        <FieldError id="consent-error" error={errors.consent} />
      </div>

      {submitError && (
        <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
          {submitError}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="rounded-full bg-brand-600 px-6 py-3 font-bold text-white transition-colors hover:bg-brand-700 disabled:cursor-wait disabled:opacity-70"
      >
        {submitting ? 'جارٍ الإرسال…' : 'أرسل التقييم واحصل على الخصم'}
      </button>
    </form>
  )
}
