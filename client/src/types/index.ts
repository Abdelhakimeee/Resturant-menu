export type CategoryId = 'starters' | 'mains' | 'desserts' | 'drinks'

export interface Category {
  id: CategoryId
  name: string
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

export interface ReservationData {
  name: string
  phone: string
  date: string
  time: string
  guests: number
}
