import type { ReactNode } from 'react'
import Container from '../components/ui/Container'
import Icon from '../components/ui/Icon'
import PageHeader from '../components/ui/PageHeader'
import WhatsAppIcon from '../components/ui/WhatsAppIcon'
import { restaurant } from '../data/restaurant'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

interface ContactItem {
  icon: ReactNode
  iconClass: string
  label: string
  value: string
  href?: string
  ltr?: boolean
  external?: boolean
}

const brandIcon = 'bg-brand-50 text-rattan'

const contactItems: ContactItem[] = [
  { icon: <Icon name="pin" className="h-6 w-6" />, iconClass: brandIcon, label: 'العنوان', value: restaurant.address },
  {
    icon: <Icon name="phone" className="h-6 w-6" />,
    iconClass: brandIcon,
    label: 'الهاتف',
    value: restaurant.phoneDisplay,
    href: `tel:${restaurant.phone}`,
    ltr: true,
  },
  {
    icon: <WhatsAppIcon className="h-6 w-6" />,
    iconClass: 'bg-whatsapp text-white',
    label: 'واتساب',
    value: 'راسلنا على واتساب',
    href: `https://wa.me/${restaurant.whatsapp}`,
    external: true,
  },
  {
    icon: <Icon name="mail" className="h-6 w-6" />,
    iconClass: brandIcon,
    label: 'البريد الإلكتروني',
    value: restaurant.email,
    href: `mailto:${restaurant.email}`,
    ltr: true,
  },
]

export default function ContactPage() {
  useDocumentTitle('اتصل بنا')

  return (
    <>
      <PageHeader title="اتصل بنا" subtitle="نسعد باستقبالكم والرد على استفساراتكم." />
      <Container className="grid gap-8 py-10 sm:py-14 lg:grid-cols-5">
        <ul className="space-y-4 lg:col-span-2">
          {contactItems.map((item) => (
            <li key={item.label} className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-brand-100">
              <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${item.iconClass}`}>{item.icon}</span>
              <div>
                <p className="text-sm text-stone-500">{item.label}</p>
                {item.href ? (
                  <a
                    href={item.href}
                    dir={item.ltr ? 'ltr' : undefined}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noreferrer' : undefined}
                    className="font-bold text-brand-700 hover:underline"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="font-bold">{item.value}</p>
                )}
              </div>
            </li>
          ))}
        </ul>

        <div className="overflow-hidden rounded-3xl shadow-sm ring-1 ring-brand-100 lg:col-span-3">
          <iframe
            title="موقع المطعم على الخريطة"
            src={restaurant.mapEmbedUrl}
            className="h-80 w-full sm:h-96 lg:h-full lg:min-h-[28rem]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </Container>
    </>
  )
}
