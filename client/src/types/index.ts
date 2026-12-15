export type CategoryId = 'starters' | 'mains' | 'desserts' | 'drinks'

export interface Category {
  id: CategoryId
  name: string
  icon: string
}

export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  category: CategoryId
  image: string
  featured?: boolean
}

export interface OpeningHour {
  days: string
  hours: string
}

export interface Review {
  id: number
  author: string
  rating: number
  comment: string
}

export interface ReviewFormData {
  rating: number
  comment: string
  phone: string
  email: string
  consent: boolean
}

/** Discount returned to the customer after a review. */
export interface IssuedDiscount {
  code: string
  percent: number
  expiresAt: string
}

/** A discount code as staff see it on /admin (phone is masked by the API). */
export interface StaffDiscount {
  code: string
  percent: number
  phone: string
  expiresAt: string
  usedAt: string | null
  status: 'valid' | 'used' | 'expired'
}

export interface StaffMember {
  id: string
  name: string
}

export type CodeStatus = 'valid' | 'used' | 'expired' | 'not_found'
