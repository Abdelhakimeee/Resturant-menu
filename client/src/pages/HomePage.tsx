import About from '../components/home/About'
import FeaturedDishes from '../components/home/FeaturedDishes'
import Hero from '../components/home/Hero'
import Reviews from '../components/home/Reviews'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function HomePage() {
  useDocumentTitle()

  return (
    <>
      <Hero />
      <About />
      <FeaturedDishes />
      <Reviews />
    </>
  )
}
