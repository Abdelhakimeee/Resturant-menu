import { Link } from 'react-router'
import { openingHours, restaurant } from '../../data/restaurant'
import Container from '../ui/Container'
import Icon from '../ui/Icon'
import WhatsAppIcon from '../ui/WhatsAppIcon'
import { navLinks } from './navLinks'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="mt-auto bg-ink text-stone-300">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <Link to="/" className="flex items-center gap-2 text-xl font-extrabold text-white">
            <img src="/favicon.svg" alt="" className="h-9 w-9" />
            {restaurant.name}
          </Link>
          <p className="mt-3 text-sm leading-relaxed">{restaurant.tagline}</p>
        </div>

        <div>
          <p className="mb-4 font-bold text-white">روابط</p>
          <ul className="space-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="hover:text-rattan">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 font-bold text-white">أوقات العمل</p>
          <ul className="space-y-2 text-sm">
            {openingHours.map((slot) => (
              <li key={slot.days} className="flex items-center gap-2">
                <Icon name="clock" className="h-4 w-4 text-rattan" />
                {slot.days}: <span dir="ltr">{slot.hours}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 font-bold text-white">تواصل معنا</p>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <Icon name="pin" className="h-4 w-4 text-rattan" />
              {restaurant.address}
            </li>
            <li className="flex items-center gap-2">
              <Icon name="phone" className="h-4 w-4 text-rattan" />
              <a href={`tel:${restaurant.phone}`} dir="ltr" className="hover:text-rattan">
                {restaurant.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <WhatsAppIcon className="h-4 w-4 text-whatsapp" />
              <a href={`https://wa.me/${restaurant.whatsapp}`} target="_blank" rel="noreferrer" className="hover:text-whatsapp">
                واتساب
              </a>
            </li>
          </ul>
        </div>
      </Container>
      <p className="border-t border-white/10 py-5 text-center text-xs">
        © {CURRENT_YEAR} {restaurant.name}. جميع الحقوق محفوظة.
      </p>
    </footer>
  )
}
