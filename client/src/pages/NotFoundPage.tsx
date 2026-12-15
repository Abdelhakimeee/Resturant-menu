import ButtonLink from '../components/ui/ButtonLink'
import Container from '../components/ui/Container'
import PageHeader from '../components/ui/PageHeader'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function NotFoundPage() {
  useDocumentTitle('الصفحة غير موجودة')

  return (
    <>
      <PageHeader title="404" subtitle="الصفحة غير موجودة" />
      <Container className="flex flex-col items-center py-16 text-center">
        <ButtonLink to="/">العودة للرئيسية</ButtonLink>
      </Container>
    </>
  )
}
