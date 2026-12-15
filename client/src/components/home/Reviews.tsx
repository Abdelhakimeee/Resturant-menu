import { discountConfig } from '../../data/discount'
import { reviews } from '../../data/reviews'
import ButtonLink from '../ui/ButtonLink'
import Container from '../ui/Container'
import Icon from '../ui/Icon'
import SectionTitle from '../ui/SectionTitle'
import OpeningHours from './OpeningHours'
import ReviewQr from './ReviewQr'

function Stars({ rating }: { rating: number }) {
  return (
    <p className="text-rattan" aria-label={`${rating} من 5`}>
      {'★'.repeat(rating)}
      <span className="text-stone-300">{'★'.repeat(5 - rating)}</span>
    </p>
  )
}

export default function Reviews() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <SectionTitle eyebrow="آراء الزبائن" title="ماذا يقول ضيوفنا" />
        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((review) => (
            <figure key={review.id} className="relative rounded-3xl bg-white p-7 shadow-sm ring-1 ring-brand-100">
              <Icon name="quote" className="absolute top-6 end-6 h-8 w-8 text-brand-100" />
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-brand-600 text-lg font-bold text-white">
                  {review.author.charAt(0)}
                </span>
                <div>
                  <figcaption className="font-bold text-ink">{review.author}</figcaption>
                  <Stars rating={review.rating} />
                </div>
              </div>
              <blockquote className="mt-4 leading-relaxed text-stone-700">«{review.comment}»</blockquote>
            </figure>
          ))}
        </div>

        <div className="mt-8 text-center">
          <ButtonLink to="/review" variant="gold" className="px-6 py-2.5 text-sm">
            <span aria-hidden="true">★</span>
            قيّم تجربتك واربح {discountConfig.percent}%
          </ButtonLink>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <OpeningHours />
          <ReviewQr />
        </div>
      </Container>
    </section>
  )
}
