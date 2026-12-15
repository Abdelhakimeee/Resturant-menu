export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('ar-MA', { year: 'numeric', month: 'long', day: 'numeric' })
}
