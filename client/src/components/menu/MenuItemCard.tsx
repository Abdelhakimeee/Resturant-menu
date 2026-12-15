import { restaurant } from '../../data/restaurant'
import type { MenuItem } from '../../types'
import { formatPrice } from '../../utils/formatPrice'
import SmartImage from '../ui/SmartImage'
import WhatsAppIcon from '../ui/WhatsAppIcon'

const orderLink = (item: MenuItem) =>
  `https://wa.me/${restaurant.whatsapp}?text=${encodeURIComponent(`مرحباً، أريد طلب: ${item.name}`)}`

export default function MenuItemCard({ item }: { item: MenuItem }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl bg-white p-3 shadow-sm ring-1 ring-brand-100 transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative overflow-hidden rounded-2xl">
        <SmartImage
          src={item.image}
          alt={item.name}
          className="aspect-[4/3] w-full transition duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 start-3 rounded-full bg-white/95 px-3 py-1 text-sm font-extrabold text-brand-700 shadow">
          {formatPrice(item.price)}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 px-2 pt-4 pb-2">
        <h3 className="text-lg font-bold text-ink">{item.name}</h3>
        <p className="flex-1 text-sm leading-relaxed text-stone-600">{item.description}</p>
        <a
          href={orderLink(item)}
          target="_blank"
          rel="noreferrer"
          aria-label={`اطلب ${item.name} عبر واتساب`}
          className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp px-4 py-2.5 text-sm font-bold text-white transition hover:bg-whatsapp-dark"
        >
          <WhatsAppIcon className="h-5 w-5" />
          اطلب عبر واتساب
        </a>
      </div>
    </article>
  )
}
