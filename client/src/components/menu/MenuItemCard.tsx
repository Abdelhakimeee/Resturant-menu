import type { MenuItem } from '../../types'
import { formatPrice } from '../../utils/formatPrice'
import SmartImage from '../ui/SmartImage'

export default function MenuItemCard({ item }: { item: MenuItem }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-brand-100 transition-shadow hover:shadow-md">
      <SmartImage src={item.image} alt={item.name} className="aspect-[4/3] w-full" />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold">{item.name}</h3>
          <span className="shrink-0 rounded-full bg-brand-100 px-3 py-1 text-sm font-bold text-brand-700">
            {formatPrice(item.price)}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-stone-600">{item.description}</p>
      </div>
    </article>
  )
}
