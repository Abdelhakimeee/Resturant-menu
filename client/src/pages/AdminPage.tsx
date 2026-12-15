import { useEffect, useState } from 'react'
import { getCurrentStaff, logout } from '../api/auth'
import CodeVerifier from '../components/admin/CodeVerifier'
import LoginForm from '../components/admin/LoginForm'
import Container from '../components/ui/Container'
import PageHeader from '../components/ui/PageHeader'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import type { StaffMember } from '../types'

/** Staff page (not linked in the navbar): log in, then verify and redeem discount codes. */
export default function AdminPage() {
  useDocumentTitle('الإدارة')
  const [staff, setStaff] = useState<StaffMember | null>(null)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    let active = true
    getCurrentStaff().then((current) => {
      if (!active) return
      setStaff(current)
      setChecking(false)
    })
    return () => {
      active = false
    }
  }, [])

  const handleLogout = async () => {
    await logout().catch(() => undefined)
    setStaff(null)
  }

  return (
    <>
      <PageHeader title="الإدارة" />
      <Container className="py-10 sm:py-14">
        <div className="mx-auto max-w-xl rounded-3xl bg-white p-6 shadow-sm ring-1 ring-brand-100 sm:p-10">
          {checking ? (
            <p className="text-center text-stone-500">جارٍ التحميل…</p>
          ) : staff ? (
            <>
              <div className="mb-6 flex items-center justify-between gap-4">
                <h2 className="text-2xl font-extrabold text-brand-700">التحقق من كود الخصم</h2>
                <button type="button" onClick={handleLogout} className="text-sm font-bold text-stone-500 hover:text-red-600">
                  خروج
                </button>
              </div>
              <p className="mb-6 text-sm text-stone-600">
                مرحباً {staff.name}. أدخل الكود الذي قدّمه الزبون للتحقق منه قبل تطبيق الخصم.
              </p>
              <CodeVerifier onUnauthorized={() => setStaff(null)} />
            </>
          ) : (
            <LoginForm onLogin={setStaff} />
          )}
        </div>
      </Container>
    </>
  )
}
