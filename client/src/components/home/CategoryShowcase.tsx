import { Link } from 'react-router'
import { categories } from '../../data/categories'
import { menuItems } from '../../data/menu'
import Container from '../ui/Container'
import SectionTitle from '../ui/SectionTitle'

export default function CategoryShowcase() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <SectionTitle eyebrow="المنيو" title="تصفّح حسب الفئة" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {categories.map((category) => {
            const count = menuItems.filter((item) => item.category === category.id).length
            return (
              <Link
                key={category.id}
                to={`/menu?category=${category.id}`}
                className="group flex flex-col items-center gap-3 rounded-3xl bg-white p-6 text-center ring-1 ring-brand-100 transition hover:-translate-y-1 hover:bg-brand-600 hover:shadow-lg"
              >
                <span className="grid h-16 w-16 place-items-center rounded-full bg-brand-50 text-3xl transition group-hover:bg-white/15">
                  {category.icon}
                </span>
                <span className="font-bold text-ink group-hover:text-white">{category.name}</span>
                <span className="text-xs text-stone-500 group-hover:text-white/80">{count} أطباق</span>
              </Link>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
