import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ApiError } from '../api/client'
import { submitReview } from '../api/reviews'
import { routes } from '../routes'

vi.mock('../api/reviews', () => ({ submitReview: vi.fn() }))
const mockedSubmit = vi.mocked(submitReview)

const discount = { code: 'DN-7KQ2XM', percent: 10, expiresAt: '2026-12-22T10:00:00.000Z' }

const renderPage = () =>
  render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: ['/review'] })} />)

async function fillAndSubmit(stars: number, { consent = true } = {}) {
  await userEvent.click(screen.getByRole('radio', { name: new RegExp(`^${stars} نجوم`) }))
  await userEvent.type(screen.getByLabelText('رقم الهاتف'), '0612345678')
  await userEvent.type(screen.getByLabelText('البريد الإلكتروني'), 'sara@gmail.com')
  if (consent) await userEvent.click(screen.getByRole('checkbox'))
  await userEvent.click(screen.getByRole('button', { name: 'أرسل التقييم واحصل على الخصم' }))
}

describe('ReviewPage', () => {
  beforeEach(() => {
    mockedSubmit.mockReset()
  })

  it('starts with 5 stars selected', () => {
    renderPage()
    expect(screen.getByRole('radio', { name: /^5 نجوم/ })).toHaveAttribute('aria-checked', 'true')
  })

  it('shows validation errors and does not call the API', async () => {
    renderPage()
    await userEvent.click(screen.getByRole('button', { name: 'أرسل التقييم واحصل على الخصم' }))
    expect(screen.getByText('المرجو الموافقة لنتمكن من إرسال كود الخصم.')).toBeInTheDocument()
    expect(mockedSubmit).not.toHaveBeenCalled()
  })

  it('requires consent', async () => {
    renderPage()
    await fillAndSubmit(5, { consent: false })
    expect(screen.getByText('المرجو الموافقة لنتمكن من إرسال كود الخصم.')).toBeInTheDocument()
    expect(mockedSubmit).not.toHaveBeenCalled()
  })

  it('shows the code and a Google invite for a 5-star review', async () => {
    mockedSubmit.mockResolvedValue(discount)
    renderPage()
    await fillAndSubmit(5)

    expect(mockedSubmit).toHaveBeenCalledWith(expect.objectContaining({ rating: 5, consent: true }))
    expect(await screen.findByText('DN-7KQ2XM')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'قيّمنا على Google' })).toBeInTheDocument()
  })

  it('does not invite low ratings to Google', async () => {
    mockedSubmit.mockResolvedValue(discount)
    renderPage()
    await fillAndSubmit(2)
    expect(await screen.findByText('DN-7KQ2XM')).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'قيّمنا على Google' })).not.toBeInTheDocument()
  })

  it('explains when the customer already got a code', async () => {
    mockedSubmit.mockImplementation(() => Promise.reject(new ApiError(409, 'DUPLICATE_CUSTOMER', 'dup')))
    renderPage()
    await fillAndSubmit(4)
    expect(await screen.findByText('حصلت سابقاً على كود خصم بهذا الرقم أو البريد الإلكتروني.')).toBeInTheDocument()
  })
})
