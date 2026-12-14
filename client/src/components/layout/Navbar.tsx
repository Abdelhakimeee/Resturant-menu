import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import { restaurant } from '../../data/restaurant'
import ButtonLink from '../ui/ButtonLink'
import Container from '../ui/Container'
import { navLinks } from './navLinks'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-lg px-3 py-2 font-medium transition-colors ${
    isActive ? 'text-brand-600' : 'text-stone-700 hover:text-brand-600'
  }`

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-brand-100 bg-white/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link to="/" onClick={close} className="text-xl font-extrabold text-brand-700">
          {restaurant.name}
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="القائمة الرئيسية" className="hidden items-center gap-2 md:flex">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} end className={linkClass}>
              {link.label}
            </NavLink>
          ))}
          <ButtonLink to="/reservation" className="ms-3 px-5 py-2">
            احجز طاولة
          </ButtonLink>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'إغلاق القائمة' : 'فتح القائمة'}
          className="rounded-lg p-2 text-brand-700 md:hidden"
        >
          <svg className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </Container>

      {/* Mobile navigation */}
      {open && (
        <nav id="mobile-menu" aria-label="قائمة الهاتف" className="border-t border-brand-100 bg-white md:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} end onClick={close} className={linkClass}>
                {link.label}
              </NavLink>
            ))}
            <ButtonLink to="/reservation" onClick={close} className="mt-2">
              احجز طاولة
            </ButtonLink>
          </Container>
        </nav>
      )}
    </header>
  )
}
