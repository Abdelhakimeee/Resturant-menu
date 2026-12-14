import { restaurant } from '../../data/restaurant'
import ButtonLink from '../ui/ButtonLink'
import Container from '../ui/Container'
import SmartImage from '../ui/SmartImage'

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-700">
      <SmartImage
        src="/images/hero.webp"
        alt=""
        loading="eager"
        fetchPriority="high"
        className="absolute inset-0 -z-10 h-full w-full opacity-40"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/80 via-ink/30 to-transparent" />
      <Container className="flex min-h-[70vh] flex-col items-center justify-center py-20 text-center text-white">
        <p className="mb-3 rounded-full bg-white/15 px-4 py-1 text-sm backdrop-blur">مرحباً بكم في</p>
        <h1 className="text-4xl font-extrabold sm:text-5xl lg:text-6xl">مطعم {restaurant.name}</h1>
        <p className="mt-4 max-w-xl text-lg text-white/90 sm:text-xl">{restaurant.tagline}</p>
        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <ButtonLink to="/reservation">احجز طاولة</ButtonLink>
          <ButtonLink to="/menu" variant="light">
            تصفح المنيو
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}
