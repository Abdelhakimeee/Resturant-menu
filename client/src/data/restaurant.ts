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

// Placeholder highlights shown on the home page: replace with real numbers.
export const stats = [
  { value: '+10K', label: 'زبون سعيد' },
  { value: '4.9', label: 'متوسط التقييم' },
  { value: '+15', label: 'طبق مميز' },
  { value: '+10', label: 'سنوات خبرة' },
]

export const features = [
  { icon: 'chef', title: 'طهاة محترفون', text: 'وصفات أصيلة بأيدٍ خبيرة' },
  { icon: 'leaf', title: 'مكونات طازجة', text: 'من السوق المحلي يومياً' },
  { icon: 'home', title: 'أجواء دافئة', text: 'مكان مريح للعائلة' },
  { icon: 'sparkle', title: 'خدمة مميزة', text: 'استقبال بابتسامة دائماً' },
] as const
