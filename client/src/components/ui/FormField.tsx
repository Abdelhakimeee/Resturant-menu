import type { InputHTMLAttributes } from 'react'
import FieldError from './FieldError'
import { inputClass } from './formStyles'

type FormFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  name: string
  error?: string
}

export default function FormField({ label, name, error, className = '', ...props }: FormFieldProps) {
  const errorId = `${name}-error`

  return (
    <div className={className}>
      <label htmlFor={name} className="mb-1 block font-medium">
        {label}
      </label>
      <input
        id={name}
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={inputClass(error)}
        {...props}
      />
      <FieldError id={errorId} error={error} />
    </div>
  )
}
