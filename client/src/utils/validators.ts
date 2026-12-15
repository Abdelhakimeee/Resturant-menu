// Moroccan numbers: 06XXXXXXXX, 07XXXXXXXX, 05XXXXXXXX or +212 6XXXXXXXX
const PHONE_REGEX = /^(?:\+212|0)[5-7]\d{8}$/
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export const isValidPhone = (phone: string) => PHONE_REGEX.test(phone.replace(/[\s-]/g, ''))
export const isValidEmail = (email: string) => EMAIL_REGEX.test(email.trim())
