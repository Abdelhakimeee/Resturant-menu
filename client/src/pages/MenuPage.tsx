import { useSearchParams } from 'react-router'
import CategoryFilter, { type FilterValue } from '../components/menu/CategoryFilter'
import MenuItemCard from '../components/menu/MenuItemCard'
import Container from '../components/ui/Container'
import PageHeader from '../components/ui/PageHeader'
import { categories } from '../data/categories'
import { menuItems } from '../data/menu'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

const isFilterValue = (value: string | null): value is FilterValue =>
  value === 'all' || categories.some((category) => category.id === value)

export default function MenuPage() {
  useDocumentTitle('المنيو')
  const [searchParams, setSearchParams] = useSearchParams()
  const param = searchParams.get('category')
  const active: FilterValue = isFilterValue(param) ? param : 'all'

  // Keep the selected category in the URL so it can be shared.
  const handleChange = (value: FilterValue) => {
    setSearchParams(value === 'all' ? {} : { category: value }, { replace: true })
  }

  const visibleCategories = active === 'all' ? categories : categories.filter((c) => c.id === active)

  return (
    <>
      <PageHeader title="المنيو" subtitle="أطباق مغربية أصيلة وأخرى عالمية، محضّرة يومياً." />
      <Container className="py-10 sm:py-14">
        <CategoryFilter categories={categories} active={active} onChange={handleChange} />

        {visibleCategories.map((category) => (
          <section key={category.id} aria-labelledby={`cat-${category.id}`} className="mt-10">
            <h2 id={`cat-${category.id}`} className="mb-5 text-2xl font-extrabold text-brand-700">
              {category.name}
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {menuItems
                .filter((item) => item.category === category.id)
                .map((item) => (
                  <MenuItemCard key={item.id} item={item} />
                ))}
            </div>
          </section>
        ))}
      </Container>
    </>
  )
}
