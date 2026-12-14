import { reviews } from '../../data/reviews'
import Container from '../ui/Container'
import SectionTitle from '../ui/SectionTitle'
import OpeningHours from './OpeningHours'
import ReviewQr from './ReviewQr'

function Stars({ rating }: { rating: number }) {
  return (
    <p className="text-saffron" aria-label={`${rating} من 5`}>
      {'★'.repeat(rating)}
      <span className="text-stone-300">{'★'.repeat(5 - rating)}</span>
    </p>
  )
}

export default function Reviews() {
  return (
    <section className="py-14 sm:py-20">
      <Container>
        <SectionTitle title="آراء زبائننا" />
        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((review) => (
            <figure key={review.id} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-brand-100">
              <Stars rating={review.rating} />
              <blockquote className="mt-3 leading-relaxed text-stone-700">«{review.comment}»</blockquote>
              <figcaption className="mt-4 font-bold text-brand-700">{review.author}</figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <OpeningHours />
          <ReviewQr />
        </div>
      </Container>
    </section>
  )
}
