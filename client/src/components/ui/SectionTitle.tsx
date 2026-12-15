interface SectionTitleProps {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'center' | 'start'
}

export default function SectionTitle({ eyebrow, title, subtitle, align = 'center' }: SectionTitleProps) {
  const centered = align === 'center'

  return (
    <div className={`mb-10 ${centered ? 'text-center' : ''}`}>
      {eyebrow && <p className="mb-2 text-sm font-bold tracking-wide text-rattan">— {eyebrow} —</p>}
      <h2 className="text-3xl font-extrabold text-ink sm:text-4xl">{title}</h2>
      {subtitle && <p className={`mt-3 max-w-2xl text-stone-600 ${centered ? 'mx-auto' : ''}`}>{subtitle}</p>}
    </div>
  )
}
