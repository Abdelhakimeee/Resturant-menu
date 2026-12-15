import { QRCodeSVG } from 'qrcode.react'
import { restaurant } from '../../data/restaurant'

export default function ReviewQr() {
  return (
    <div className="flex flex-col items-center rounded-3xl bg-brand-600 p-6 text-center text-white sm:p-8">
      <h3 className="text-xl font-bold">قيّم تجربتك على Google</h3>
      <p className="mt-2 text-sm text-white/85">امسح الرمز بكاميرا هاتفك واترك رأيك.</p>
      <a
        href={restaurant.googleReviewUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-5 rounded-2xl bg-white p-3"
        aria-label="فتح صفحة التقييم على Google"
      >
        <QRCodeSVG value={restaurant.googleReviewUrl} size={148} fgColor="#3f4f22" />
      </a>
    </div>
  )
}
