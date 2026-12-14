import { restaurant } from '../data/restaurant'

export function formatPrice(price: number): string {
  return `${price} ${restaurant.currency}`
}
