import type { Category, CategoryId } from '../../types'

export type FilterValue = CategoryId | 'all'

interface CategoryFilterProps {
  categories: Category[]
  active: FilterValue
  onChange: (value: FilterValue) => void
}

export default function CategoryFilter({ categories, active, onChange }: CategoryFilterProps) {
  const options: { id: FilterValue; name: string; icon: string }[] = [{ id: 'all', name: 'الكل', icon: '🍽️' }, ...categories]

  return (
    <div role="group" aria-label="تصفية حسب الفئة" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
      {options.map((option) => {
        const isActive = option.id === active
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(option.id)}
            className={`inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${
              isActive ? 'bg-brand-600 text-white' : 'bg-white text-stone-700 ring-1 ring-brand-100 hover:bg-brand-100'
            }`}
          >
            <span aria-hidden="true">{option.icon}</span>
            {option.name}
          </button>
        )
      })}
    </div>
  )
}
