import type { ReactNode } from 'react'
import { Link } from 'react-router'

type Variant = 'primary' | 'outline' | 'light'

const variants: Record<Variant, string> = {
  primary: 'bg-brand-600 text-white hover:bg-brand-700',
  outline: 'border-2 border-brand-600 text-brand-600 hover:bg-brand-600 hover:text-white',
  light: 'bg-white/95 text-brand-700 hover:bg-white',
}

interface ButtonLinkProps {
  to: string
  children: ReactNode
  variant?: Variant
  className?: string
  onClick?: () => void
}

export default function ButtonLink({ to, children, variant = 'primary', className = '', onClick }: ButtonLinkProps) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`inline-flex items-center justify-center rounded-full px-6 py-3 font-bold transition-colors ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  )
}
