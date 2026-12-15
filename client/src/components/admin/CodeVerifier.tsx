import { useState, type FormEvent } from 'react'
import { findDiscount, getCodeStatus, redeemDiscount } from '../../services/discountService'
import type { CodeStatus, DiscountCode } from '../../types'
import { formatDate } from '../../utils/formatDate'
import { inputClass } from '../ui/formStyles'

const statusStyles: Record<CodeStatus, { label: string; className: string }> = {
  valid: { label: '✅ الكود صالح', className: 'bg-green-50 text-mint' },
  used: { label: '⛔ الكود مستعمل من قبل', className: 'bg-red-50 text-red-700' },
  expired: { label: '⌛ انتهت صلاحية الكود', className: 'bg-amber-50 text-amber-800' },
  not_found: { label: '❓ الكود غير موجود', className: 'bg-stone-100 text-stone-700' },
}

export default function CodeVerifier() {
  const [code, setCode] = useState('')
  const [entry, setEntry] = useState<DiscountCode>()
  const [status, setStatus] = useState<CodeStatus>()
  const [redeemed, setRedeemed] = useState(false)

  const handleVerify = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!code.trim()) return
    const found = findDiscount(code)
    setEntry(found)
    setStatus(getCodeStatus(found))
    setRedeemed(false)
  }

  const handleRedeem = () => {
    if (!entry) return
    redeemDiscount(entry.code)
    setEntry(findDiscount(entry.code))
    setStatus('used')
    setRedeemed(true)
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
          className="shrink-0 rounded-full bg-brand-600 px-6 py-3 font-bold text-white hover:bg-brand-700"
        >
          تحقق
        </button>
      </form>

      {status && (
        <div role="status" className={`rounded-2xl p-5 ${statusStyles[status].className}`}>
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
