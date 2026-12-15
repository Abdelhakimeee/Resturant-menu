import { restaurant } from '../../data/restaurant'
import ButtonLink from '../ui/ButtonLink'
import Container from '../ui/Container'

export default function CtaBanner() {
  return (
    <Container className="pb-16 sm:pb-24">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-brand-700 px-6 py-12 text-center text-white sm:px-12 md:flex md:items-center md:justify-between md:text-start">
        <img src="/images/interior.webp" alt="" aria-hidden="true" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-l from-brand-700 via-brand-700/90 to-brand-700/60" />
        <div>
          <h2 className="text-3xl font-extrabold sm:text-4xl">جاهز لتجربة نكهة لا تُنسى؟</h2>
          <p className="mt-2 text-white/85">ننتظركم في {restaurant.name} كل يوم.</p>
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center md:mt-0">
          <ButtonLink to="/menu" variant="gold">
            تصفح المنيو
          </ButtonLink>
          <ButtonLink to="/contact" variant="glass">
            اتصل بنا
          </ButtonLink>
        </div>
      </div>
    </Container>
  )
}
