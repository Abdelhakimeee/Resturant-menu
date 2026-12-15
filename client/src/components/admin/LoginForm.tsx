import { useState, type FormEvent } from 'react'
import { login } from '../../api/auth'
import { ApiError } from '../../api/client'
import type { StaffMember } from '../../types'
import FormField from '../ui/FormField'

export default function LoginForm({ onLogin }: { onLogin: (staff: StaffMember) => void }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string>()
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setLoading(true)
    setError(undefined)
    try {
      onLogin(await login(email, password))
    } catch (err) {
      setError(
        err instanceof ApiError && err.code === 'RATE_LIMITED'
          ? 'محاولات كثيرة، حاول بعد 15 دقيقة.'
          : err instanceof ApiError && err.status === 401
            ? 'البريد الإلكتروني أو كلمة المرور غير صحيحة.'
            : 'تعذّر تسجيل الدخول، حاول مجدداً.',
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <h2 className="text-2xl font-extrabold text-brand-700">دخول الموظفين</h2>
      <FormField
        label="البريد الإلكتروني"
        name="email"
        type="email"
        dir="ltr"
        autoComplete="username"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />
      <FormField
        label="كلمة المرور"
        name="password"
        type="password"
        dir="ltr"
        autoComplete="current-password"
        required
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />
      {error && (
        <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={loading}
        className="rounded-full bg-brand-600 px-6 py-3 font-bold text-white hover:bg-brand-700 disabled:opacity-70"
      >
        {loading ? 'جارٍ الدخول…' : 'دخول'}
      </button>
    </form>
  )
}
