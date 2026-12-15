import type { ReactNode } from 'react'
import { Link } from 'react-router'

type Variant = 'primary' | 'gold' | 'outline' | 'light' | 'glass'

const variants: Record<Variant, string> = {
  primary: 'bg-brand-600 text-white hover:bg-brand-700',
  gold: 'bg-rattan text-white shadow-lg shadow-rattan/30 hover:brightness-110',
  outline: 'border-2 border-brand-600 text-brand-600 hover:bg-brand-600 hover:text-white',
  light: 'bg-white text-brand-700 hover:bg-brand-50',
  glass: 'bg-white/10 text-white ring-1 ring-white/30 backdrop-blur hover:bg-white/20',
}

interface ButtonLinkProps {
  to: string
  children: ReactNode
  variant?: Variant
  className?: string
}

export default function ButtonLink({ to, children, variant = 'primary', className = '' }: ButtonLinkProps) {
  return (
    <Link
      to={to}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-bold transition ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  )
}
