import { useState, type FormEvent } from 'react'
import { ApiError } from '../../api/client'
import { getDiscount, redeemDiscount } from '../../api/discounts'
import type { CodeStatus, StaffDiscount } from '../../types'
import { formatDate } from '../../utils/formatDate'
import { inputClass } from '../ui/formStyles'

const statusStyles: Record<CodeStatus, { label: string; className: string }> = {
  valid: { label: '✅ الكود صالح', className: 'bg-green-50 text-mint' },
  used: { label: '⛔ الكود مستعمل من قبل', className: 'bg-red-50 text-red-700' },
  expired: { label: '⌛ انتهت صلاحية الكود', className: 'bg-amber-50 text-amber-800' },
  not_found: { label: '❓ الكود غير موجود', className: 'bg-stone-100 text-stone-700' },
}

/** Maps API errors to a status shown to staff; rethrows anything else. */
function statusFromError(error: unknown): CodeStatus {
  if (error instanceof ApiError) {
    if (error.status === 404 || error.status === 400) return 'not_found'
    if (error.code === 'CODE_USED') return 'used'
    if (error.code === 'CODE_EXPIRED') return 'expired'
  }
  throw error
}

interface CodeVerifierProps {
  onUnauthorized: () => void
}

export default function CodeVerifier({ onUnauthorized }: CodeVerifierProps) {
  const [code, setCode] = useState('')
  const [entry, setEntry] = useState<StaffDiscount>()
  const [status, setStatus] = useState<CodeStatus>()
  const [redeemed, setRedeemed] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string>()

  const run = async (action: () => Promise<void>) => {
    setLoading(true)
    setError(undefined)
    try {
      await action()
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) return onUnauthorized()
      setError('تعذّر الاتصال بالخادم، حاول مجدداً.')
    } finally {
      setLoading(false)
    }
  }

  const handleVerify = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!code.trim()) return
    setRedeemed(false)
    void run(async () => {
      try {
        const found = await getDiscount(code)
        setEntry(found)
        setStatus(found.status)
      } catch (err) {
        setEntry(undefined)
        setStatus(statusFromError(err))
      }
    })
  }

  const handleRedeem = () => {
    if (!entry) return
    void run(async () => {
      try {
        setEntry(await redeemDiscount(entry.code))
        setStatus('used')
        setRedeemed(true)
      } catch (err) {
        setStatus(statusFromError(err))
      }
    })
  }

  return (
    <div className="grid gap-6">
      <form onSubmit={handleVerify} className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="code" className="sr-only">
          كود الخصم
        </label>
        <input
          id="code"
          value={code}
          onChange={(event) => setCode(event.target.value)}
          dir="ltr"
          placeholder="DN-XXXXXX"
          autoComplete="off"
          className={`${inputClass()} text-center text-lg font-bold uppercase tracking-widest`}
        />
        <button
          type="submit"
          disabled={loading}
          className="shrink-0 rounded-full bg-brand-600 px-6 py-3 font-bold text-white hover:bg-brand-700 disabled:opacity-70"
        >
          تحقق
        </button>
      </form>

      {error && (
        <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {status && (
        <div role="status" className={`rounded-2xl p-5 ${statusStyles[redeemed ? 'valid' : status].className}`}>
          <p className="text-lg font-bold">
            {redeemed ? '✅ تم تطبيق الخصم وتعليم الكود كمستعمل' : statusStyles[status].label}
          </p>
          {entry && (
            <dl className="mt-3 grid grid-cols-2 gap-y-1 text-sm text-stone-700">
              <dt>الخصم</dt>
              <dd className="font-bold">{entry.percent}%</dd>
              <dt>الهاتف</dt>
              <dd dir="ltr" className="text-end">{entry.phone}</dd>
              <dt>صالح حتى</dt>
              <dd>{formatDate(entry.expiresAt)}</dd>
              {entry.usedAt && (
                <>
                  <dt>استُعمل في</dt>
                  <dd>{formatDate(entry.usedAt)}</dd>
                </>
              )}
            </dl>
          )}
          {status === 'valid' && !redeemed && (
            <button
              type="button"
              onClick={handleRedeem}
              disabled={loading}
              className="mt-4 w-full rounded-full bg-mint px-6 py-3 font-bold text-white hover:opacity-90"
            >
              تطبيق الخصم (تعليمه كمستعمل)
            </button>
          )}
        </div>
      )}
    </div>
  )
}
