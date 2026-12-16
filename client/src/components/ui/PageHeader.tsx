import type { ReactNode } from 'react'
import Container from './Container'

const BG_IMAGE = '/images/hero.webp'

type PageHeaderProps = { title: string; subtitle?: string; children?: ReactNode }

export default function PageHeader({ title, subtitle, children }: PageHeaderProps) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-700 pt-32 pb-14 text-center text-white sm:pt-36 sm:pb-20">
      <img src={BG_IMAGE} alt="" aria-hidden="true" className="absolute inset-0 -z-20 h-full w-full scale-110 object-cover blur-xl" />
      <div className="absolute inset-0 -z-10 bg-brand-700/85" />
      <Container>
        <h1 className="text-4xl font-extrabold sm:text-5xl">{title}</h1>
        {subtitle && <p className="mx-auto mt-4 max-w-xl text-lg text-white/85">{subtitle}</p>}
        {children}
      </Container>
    </section>
  )
}
