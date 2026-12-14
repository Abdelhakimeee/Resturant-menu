import { useEffect } from 'react'
import { restaurant } from '../data/restaurant'

export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${restaurant.name}` : `مطعم ${restaurant.name}`
  }, [title])
}
