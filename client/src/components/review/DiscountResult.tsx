import { discountConfig } from '../../data/discount'
import { restaurant } from '../../data/restaurant'
import type { IssuedDiscount } from '../../types'
import { formatDate } from '../../utils/formatDate'

interface DiscountResultProps {
  discount: IssuedDiscount
  rating: number
}

export default function DiscountResult({ discount, rating }: DiscountResultProps) {
  const inviteToGoogle = rating >= discountConfig.googleInviteMinRating

  return (
    <div role="status" className="text-center">
      <h2 className="text-2xl font-extrabold text-mint">شكراً على تقييمك! 🎉</h2>
      <p className="mt-3 text-stone-700">
        هذا كود خصم {discount.percent}% على زيارتك القادمة:
      </p>
      <p
        dir="ltr"
        className="mx-auto mt-4 w-fit rounded-2xl border-2 border-dashed border-brand-600 bg-brand-50 px-6 py-3 text-3xl font-extrabold tracking-widest text-brand-700"
      >
        {discount.code}
      </p>
      <ul className="mt-4 space-y-1 text-sm text-stone-600">
        <li>صالح حتى {formatDate(discount.expiresAt)}.</li>
        <li>يُستعمل مرة واحدة فقط. قدّمه للنادل قبل الأداء.</li>
        <li>احتفظ بلقطة شاشة لهذا الكود.</li>
      </ul>

      {inviteToGoogle && (
        <div className="mt-8 rounded-2xl bg-brand-100 p-5">
          <p className="font-bold text-brand-700">أعجبتك تجربتك؟</p>
          <p className="mt-1 text-sm text-stone-700">ساعدنا بتقييمك على Google أيضاً، يأخذ دقيقة فقط.</p>
          <a
            href={restaurant.googleReviewUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex rounded-full bg-brand-600 px-6 py-2 font-bold text-white hover:bg-brand-700"
          >
            قيّمنا على Google
          </a>
        </div>
      )}
    </div>
  )
}
