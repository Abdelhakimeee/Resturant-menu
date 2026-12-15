import CodeVerifier from '../components/admin/CodeVerifier'
import Container from '../components/ui/Container'
import PageHeader from '../components/ui/PageHeader'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

/**
 * Staff page to verify and redeem discount codes.
 * Not linked in the navbar. No authentication yet: login and real storage
 * come with the backend. Until then codes live in this browser's localStorage.
 */
export default function AdminPage() {
  useDocumentTitle('الإدارة')

  return (
    <>
      <PageHeader title="الإدارة" />
      <Container className="py-10 sm:py-14">
      <div className="mx-auto max-w-xl rounded-3xl bg-white p-6 shadow-sm ring-1 ring-brand-100 sm:p-10">
        <h1 className="text-2xl font-extrabold text-brand-700">التحقق من كود الخصم</h1>
        <p className="mt-2 mb-6 text-sm text-stone-600">أدخل الكود الذي قدّمه الزبون للتحقق منه قبل تطبيق الخصم.</p>
        <CodeVerifier />
        <p className="mt-8 rounded-xl bg-amber-50 p-3 text-xs text-amber-800">
          نسخة تجريبية: الأكواد محفوظة في هذا المتصفح فقط إلى حين ربط الخادم.
        </p>
      </div>
      </Container>
    </>
  )
}
