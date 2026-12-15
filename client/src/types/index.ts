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
}

export interface DiscountCode {
  code: string
  percent: number
  phone: string
  email: string
  createdAt: string
  expiresAt: string
  usedAt: string | null
}

export type CodeStatus = 'valid' | 'used' | 'expired' | 'not_found'
