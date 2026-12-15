import About from '../components/home/About'
import CategoryShowcase from '../components/home/CategoryShowcase'
import CtaBanner from '../components/home/CtaBanner'
import FeaturedDishes from '../components/home/FeaturedDishes'
import FeatureStrip from '../components/home/FeatureStrip'
import Hero from '../components/home/Hero'
import Reviews from '../components/home/Reviews'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function HomePage() {
  useDocumentTitle()

  return (
    <>
      <Hero />
      <FeatureStrip />
      <CategoryShowcase />
      <FeaturedDishes />
      <About />
      <Reviews />
      <CtaBanner />
    </>
  )
}
