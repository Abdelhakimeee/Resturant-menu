import { restaurant } from '../../data/restaurant'
import Container from '../ui/Container'
import SmartImage from '../ui/SmartImage'

export default function About() {
  return (
    <section className="py-14 sm:py-20">
      <Container className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
        <div>
          <h2 className="text-2xl font-extrabold text-brand-700 sm:text-3xl">من نحن</h2>
          <span aria-hidden="true" className="mt-3 block h-1 w-16 rounded-full bg-saffron" />
          <p className="mt-5 leading-loose text-stone-700">{restaurant.about}</p>
        </div>
        <SmartImage src="/images/interior.webp" alt="القاعة الداخلية للمطعم" className="aspect-[4/3] w-full rounded-3xl shadow-lg" />
      </Container>
    </section>
  )
}
