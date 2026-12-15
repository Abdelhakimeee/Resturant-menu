/** Stores Moroccan numbers in one format (0XXXXXXXXX) so duplicates are detected. */
export function normalizePhone(phone: string): string {
  const compact = phone.replace(/[\s-]/g, '')
  return compact.startsWith('+212') ? `0${compact.slice(4)}` : compact
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase()
}

export function normalizeCode(code: string): string {
  return code.trim().toUpperCase()
}
