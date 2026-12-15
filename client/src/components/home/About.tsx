import { restaurant, stats } from '../../data/restaurant'
import ButtonLink from '../ui/ButtonLink'
import Container from '../ui/Container'
import SectionTitle from '../ui/SectionTitle'
import SmartImage from '../ui/SmartImage'

export default function About() {
  return (
    <section className="py-16 sm:py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <div className="relative">
          <SmartImage
            src="/images/interior.webp"
            alt="قاعة الطعام في المطعم"
            className="aspect-[4/3] w-full rounded-[2rem] shadow-xl"
          />
          <div className="absolute -bottom-6 end-6 rounded-3xl bg-brand-600 px-6 py-4 text-white shadow-xl">
            <p className="text-3xl font-extrabold">+10</p>
            <p className="text-sm text-white/85">سنوات من النكهة</p>
          </div>
        </div>

        <div>
          <SectionTitle eyebrow="من نحن" title={`مطعم ${restaurant.name}`} align="start" />
          <p className="-mt-4 leading-loose text-stone-700">{restaurant.about}</p>

          <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl bg-white p-4 text-center ring-1 ring-brand-100">
                <dd className="text-2xl font-extrabold text-brand-700" dir="ltr">
                  {stat.value}
                </dd>
                <dt className="mt-1 text-xs text-stone-500">{stat.label}</dt>
              </div>
            ))}
          </dl>

          <ButtonLink to="/contact" className="mt-8">
            زورونا
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}
