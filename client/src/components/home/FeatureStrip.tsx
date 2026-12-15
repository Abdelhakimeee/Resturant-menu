import { features } from '../../data/restaurant'
import Container from '../ui/Container'
import Icon from '../ui/Icon'

export default function FeatureStrip() {
  return (
    <Container className="relative z-10 -mt-14">
      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-brand-100 shadow-xl lg:grid-cols-4">
        {features.map((feature) => (
          <li key={feature.title} className="flex flex-col items-center gap-2 bg-white p-5 text-center sm:flex-row sm:text-start">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-rattan">
              <Icon name={feature.icon} className="h-6 w-6" />
            </span>
            <div>
              <p className="font-bold text-ink">{feature.title}</p>
              <p className="text-xs text-stone-500 sm:text-sm">{feature.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Container>
  )
}
