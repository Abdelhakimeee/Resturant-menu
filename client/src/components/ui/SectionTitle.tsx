interface SectionTitleProps {
  title: string
  subtitle?: string
}

export default function SectionTitle({ title, subtitle }: SectionTitleProps) {
  return (
    <div className="mb-8 text-center sm:mb-10">
      <h2 className="text-2xl font-extrabold text-brand-700 sm:text-3xl">{title}</h2>
      <span aria-hidden="true" className="mx-auto mt-3 block h-1 w-16 rounded-full bg-saffron" />
      {subtitle && <p className="mx-auto mt-4 max-w-2xl text-stone-600">{subtitle}</p>}
    </div>
  )
}
