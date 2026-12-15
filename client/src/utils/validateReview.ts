import type { ReviewFormData } from '../types'
import { isValidEmail, isValidPhone } from './validators'

export type ReviewErrors = Partial<Record<keyof ReviewFormData, string>>

export const MAX_COMMENT_LENGTH = 500

export function validateReview(data: ReviewFormData): ReviewErrors {
  const errors: ReviewErrors = {}

  if (!Number.isInteger(data.rating) || data.rating < 1 || data.rating > 5) {
    errors.rating = 'المرجو اختيار تقييم من 1 إلى 5 نجوم.'
  }

  if (data.comment.length > MAX_COMMENT_LENGTH) {
    errors.comment = `التعليق طويل جداً (${MAX_COMMENT_LENGTH} حرف كحد أقصى).`
  }

  if (!isValidPhone(data.phone)) {
    errors.phone = 'رقم الهاتف غير صحيح (مثال: 0612345678).'
  }

  if (!isValidEmail(data.email)) {
    errors.email = 'البريد الإلكتروني غير صحيح (مثال: name@gmail.com).'
  }

  if (!data.consent) {
    errors.consent = 'المرجو الموافقة لنتمكن من إرسال كود الخصم.'
  }

  return errors
}
