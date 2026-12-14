import ButtonLink from '../components/ui/ButtonLink'
import Container from '../components/ui/Container'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function NotFoundPage() {
  useDocumentTitle('الصفحة غير موجودة')

  return (
    <Container className="flex flex-col items-center py-24 text-center">
      <p className="text-6xl font-extrabold text-brand-600">404</p>
      <h1 className="mt-4 text-2xl font-bold">الصفحة غير موجودة</h1>
      <ButtonLink to="/" className="mt-8">
        العودة للرئيسية
      </ButtonLink>
    </Container>
  )
}
