import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import { restaurant } from '../../data/restaurant'
import { useScrolled } from '../../hooks/useScrolled'
import Container from '../ui/Container'
import Icon from '../ui/Icon'
import { navLinks } from './navLinks'

/**
 * Fixed navbar that sits transparently over the page header
 * and turns into a blurred cream bar once the user scrolls.
 */
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const scrolled = useScrolled()
  const solid = scrolled || open
  const close = () => setOpen(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid ? 'bg-brand-50/90 shadow-sm backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <Container className="flex h-18 items-center justify-between gap-4">
        <Link to="/" onClick={close} className={`flex items-center gap-2 text-xl font-extrabold ${solid ? 'text-brand-700' : 'text-white'}`}>
          <img src="/favicon.svg" alt="" className="h-9 w-9" />
          {restaurant.name}
        </Link>

        <nav
          aria-label="القائمة الرئيسية"
          className={`hidden items-center gap-1 rounded-full p-1 md:flex ${solid ? 'bg-white/70 ring-1 ring-brand-100' : 'bg-white/10 ring-1 ring-white/20 backdrop-blur'}`}
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end
              className={({ isActive }) =>
                `rounded-full px-5 py-2 text-sm font-bold transition-colors ${
                  isActive
                    ? 'bg-rattan text-white'
                    : solid
                      ? 'text-stone-700 hover:text-brand-600'
                      : 'text-white/90 hover:text-white'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <a
          href={`tel:${restaurant.phone}`}
          className="hidden items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-700 md:inline-flex"
        >
          <Icon name="phone" className="h-4 w-4" />
          <span dir="ltr">{restaurant.phoneDisplay}</span>
        </a>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'إغلاق القائمة' : 'فتح القائمة'}
          className={`rounded-full p-2 md:hidden ${solid ? 'text-brand-700' : 'bg-white/10 text-white backdrop-blur'}`}
        >
          <Icon name={open ? 'close' : 'menu'} className="h-7 w-7" />
        </button>
      </Container>

      {/* Mobile menu */}
      {open && (
        <nav id="mobile-menu" aria-label="قائمة الهاتف" className="border-t border-brand-100 bg-brand-50 md:hidden">
          <Container className="flex flex-col gap-2 py-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end
                onClick={close}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-2xl px-5 py-4 text-lg font-bold ${
                    isActive ? 'bg-brand-600 text-white' : 'bg-white text-stone-800 ring-1 ring-brand-100'
                  }`
                }
              >
                {link.label}
                <Icon name="arrow" className="h-5 w-5 opacity-60" />
              </NavLink>
            ))}
            <a
              href={`tel:${restaurant.phone}`}
              className="mt-2 flex items-center justify-center gap-2 rounded-full bg-rattan px-6 py-4 font-bold text-white"
            >
              <Icon name="phone" />
              اتصل الآن
            </a>
          </Container>
        </nav>
      )}
    </header>
  )
}
