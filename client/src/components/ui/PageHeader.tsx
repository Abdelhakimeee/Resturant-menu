import Container from './Container'

export default function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <section className="bg-brand-700 py-12 text-center text-white sm:py-16">
      <Container>
        <h1 className="text-3xl font-extrabold sm:text-4xl">{title}</h1>
        {subtitle && <p className="mx-auto mt-3 max-w-xl text-white/85">{subtitle}</p>}
      </Container>
    </section>
  )
}
