import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { beforeEach, describe, expect, it } from 'vitest'
import { routes } from '../routes'

const renderAt = (path: string) =>
  render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />)

async function submitReview(stars: number) {
  await userEvent.click(screen.getByRole('radio', { name: new RegExp(`^${stars} نجوم`) }))
  await userEvent.type(screen.getByLabelText('رقم الهاتف'), '0612345678')
  await userEvent.type(screen.getByLabelText('البريد الإلكتروني'), 'sara@gmail.com')
  await userEvent.click(screen.getByRole('button', { name: 'أرسل التقييم واحصل على الخصم' }))
}

describe('Review and admin flow', () => {
  beforeEach(() => localStorage.clear())

  it('shows validation errors on an empty form', async () => {
    renderAt('/review')
    await userEvent.click(screen.getByRole('button', { name: 'أرسل التقييم واحصل على الخصم' }))
    expect(screen.getByText('المرجو اختيار تقييم من 1 إلى 5 نجوم.')).toBeInTheDocument()
  })

  it('gives a code and a Google invite for a 5-star review', async () => {
    renderAt('/review')
    await submitReview(5)
    expect(screen.getByText(/^DN-/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'قيّمنا على Google' })).toBeInTheDocument()
  })

  it('does not invite low ratings to Google', async () => {
    renderAt('/review')
    await submitReview(2)
    expect(screen.getByText(/^DN-/)).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'قيّمنا على Google' })).not.toBeInTheDocument()
  })

  it('lets staff verify and redeem the code once', async () => {
    const { unmount } = renderAt('/review')
    await submitReview(4)
    const code = screen.getByText(/^DN-/).textContent ?? ''
    unmount()

    renderAt('/admin')
    await userEvent.type(screen.getByLabelText('كود الخصم'), code)
    await userEvent.click(screen.getByRole('button', { name: 'تحقق' }))
    expect(screen.getByText('✅ الكود صالح')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'تطبيق الخصم (تعليمه كمستعمل)' }))
    await userEvent.click(screen.getByRole('button', { name: 'تحقق' }))
    expect(screen.getByText('⛔ الكود مستعمل من قبل')).toBeInTheDocument()
  })
})
