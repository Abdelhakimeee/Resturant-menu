import { featuredItems } from '../../data/menu'
import MenuItemCard from '../menu/MenuItemCard'
import ButtonLink from '../ui/ButtonLink'
import Container from '../ui/Container'
import SectionTitle from '../ui/SectionTitle'

export default function FeaturedDishes() {
  return (
    <section className="bg-white py-14 sm:py-20">
      <Container>
        <SectionTitle title="أبرز أطباقنا" subtitle="اختيارات الشيف التي يطلبها زبائننا أكثر." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredItems.map((item) => (
            <MenuItemCard key={item.id} item={item} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <ButtonLink to="/menu" variant="outline">
            المنيو الكامل
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}
