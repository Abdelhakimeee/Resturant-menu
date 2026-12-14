import { Link } from 'react-router'
import { openingHours, restaurant } from '../../data/restaurant'
import Container from '../ui/Container'
import { navLinks } from './navLinks'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="mt-auto bg-ink text-stone-300">
      <Container className="grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <p className="text-xl font-extrabold text-white">{restaurant.name}</p>
          <p className="mt-2 text-sm">{restaurant.tagline}</p>
        </div>

        <div>
          <p className="mb-3 font-bold text-white">روابط</p>
          <ul className="space-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="hover:text-saffron">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/reservation" className="hover:text-saffron">
                احجز طاولة
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="mb-3 font-bold text-white">أوقات العمل</p>
          <ul className="space-y-1 text-sm">
            {openingHours.map((slot) => (
              <li key={slot.days}>
                {slot.days}: <span dir="ltr">{slot.hours}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <p className="border-t border-white/10 py-4 text-center text-xs">
        © {CURRENT_YEAR} {restaurant.name}. جميع الحقوق محفوظة.
      </p>
    </footer>
  )
}
