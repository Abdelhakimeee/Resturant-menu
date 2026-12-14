import type { OpeningHour } from '../types'

// Placeholder business details: replace with the real restaurant's data.
export const restaurant = {
  name: 'دار النكهة',
  tagline: 'نكهات مغربية أصيلة بلمسة عالمية',
  about:
    'في دار النكهة نحضّر أطباقنا يومياً من مكونات طازجة ومحلية، بوصفات مغربية تقليدية وأطباق عالمية مختارة، في أجواء دافئة تناسب العائلة والأصدقاء.',
  address: 'شارع محمد الخامس، مراكش، المغرب',
  phone: '+212600000000',
  phoneDisplay: '0600-000000',
  whatsapp: '212600000000',
  email: 'contact@example.com',
  mapEmbedUrl: 'https://www.google.com/maps?q=Marrakech%2C%20Morocco&output=embed',
  googleReviewUrl: 'https://search.google.com/local/writereview?placeid=YOUR_PLACE_ID',
  currency: 'درهم',
}

export const openingHours: OpeningHour[] = [
  { days: 'الاثنين - الخميس', hours: '12:00 - 23:00' },
  { days: 'الجمعة', hours: '14:00 - 23:30' },
  { days: 'السبت - الأحد', hours: '12:00 - 23:30' },
]

// Reservation slots offered in the booking form (24h format).
export const reservationHours = { open: '12:00', close: '23:00' }
