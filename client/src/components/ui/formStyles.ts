export const inputClass = (error?: string) =>
  `w-full rounded-xl border bg-white px-4 py-3 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100 ${
    error ? 'border-red-500' : 'border-stone-300'
  }`
