import { restaurant } from '../../data/restaurant'
import ButtonLink from '../ui/ButtonLink'
import Container from '../ui/Container'

const HERO_IMAGE = '/images/hero.webp'

/**
 * Portrait hero photo:
 * - mobile: full-bleed background with a dark overlay behind the text
 * - desktop: text beside the photo shown as a tall card, over a blurred copy of it
 * The fixed navbar overlays the top of this section.
 */
export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink">
      <img
        src={HERO_IMAGE}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[50%_40%] md:scale-110 md:blur-2xl"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/60 to-ink/40 md:bg-gradient-to-l md:from-brand-700/95 md:via-brand-700/85 md:to-brand-700/60" />

      <Container className="grid min-h-[92vh] items-center gap-10 pt-28 pb-24 md:grid-cols-2 md:pb-28">
        <div className="text-center text-white md:text-start">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm ring-1 ring-white/20 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-rattan" />
            مرحباً بكم في مطعم {restaurant.name}
          </p>
          <h1 className="text-5xl leading-tight font-extrabold sm:text-6xl lg:text-7xl">
            نكهات مغربية <span className="text-rattan">أصيلة</span>
            <br />
            بلمسة عالمية
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-lg text-white/85 md:mx-0">{restaurant.about}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
            <ButtonLink to="/menu" variant="gold">
              تصفح المنيو
            </ButtonLink>
            <ButtonLink to="/contact" variant="glass">
              زورونا
            </ButtonLink>
          </div>
        </div>

        <div className="relative hidden justify-self-center md:block">
          <img
            src={HERO_IMAGE}
            alt="قاعة المطعم بإضاءة دافئة وفوانيس من الخيزران"
            className="aspect-[4/5] w-full max-w-md rounded-[2.5rem] object-cover shadow-2xl ring-1 ring-white/20 lg:max-w-lg"
          />
          <div className="absolute -bottom-6 -start-6 rounded-3xl bg-white px-5 py-4 shadow-xl">
            <p className="text-2xl font-extrabold text-brand-700">4.9 ★</p>
            <p className="text-xs text-stone-600">تقييم زبائننا</p>
          </div>
        </div>
      </Container>
    </section>
  )
}
