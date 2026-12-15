interface StarRatingProps {
  value: number
  onChange: (value: number) => void
  error?: string
}

const labels = ['سيئ', 'مقبول', 'جيد', 'جيد جداً', 'ممتاز']

export default function StarRating({ value, onChange, error }: StarRatingProps) {
  return (
    <fieldset>
      <legend className="mb-2 font-medium">تقييمك</legend>
      <div role="radiogroup" aria-label="التقييم" className="flex items-center gap-1" dir="ltr">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            role="radio"
            aria-checked={value === star}
            aria-label={`${star} نجوم: ${labels[star - 1]}`}
            onClick={() => onChange(star)}
            className={`text-4xl transition-transform hover:scale-110 sm:text-5xl ${
              star <= value ? 'text-rattan' : 'text-stone-300'
            }`}
          >
            ★
          </button>
        ))}
      </div>
      <p className="mt-1 h-5 text-sm text-stone-600">{value > 0 && labels[value - 1]}</p>
      {error && <p className="text-sm text-red-600">{error}</p>}
    </fieldset>
  )
}
