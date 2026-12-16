import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { getCurrentStaff, login } from '../api/auth'
import { ApiError } from '../api/client'
import { getDiscount, redeemDiscount } from '../api/discounts'
import { routes } from '../routes'

vi.mock('../api/auth', () => ({ getCurrentStaff: vi.fn(), login: vi.fn(), logout: vi.fn() }))
vi.mock('../api/discounts', () => ({ getDiscount: vi.fn(), redeemDiscount: vi.fn() }))

const staff = { id: '1', name: 'Amina' }
const valid = {
  code: 'DN-7KQ2XM',
  percent: 10,
  phone: '06****5678',
  expiresAt: '2026-12-22T10:00:00.000Z',
  usedAt: null,
  status: 'valid' as const,
}

const renderPage = () =>
  render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: ['/admin'] })} />)

describe('AdminPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('asks staff to log in first', async () => {
    vi.mocked(getCurrentStaff).mockResolvedValue(null)
    vi.mocked(login).mockResolvedValue(staff)
    renderPage()

    await userEvent.type(await screen.findByLabelText('البريد الإلكتروني'), 'staff@darnakha.ma')
    await userEvent.type(screen.getByLabelText('كلمة المرور'), 'correct-horse')
    await userEvent.click(screen.getByRole('button', { name: 'دخول' }))

    expect(login).toHaveBeenCalledWith('staff@darnakha.ma', 'correct-horse')
    expect(await screen.findByText('التحقق من كود الخصم')).toBeInTheDocument()
  })

  it('shows a login error for wrong credentials', async () => {
    vi.mocked(getCurrentStaff).mockResolvedValue(null)
    vi.mocked(login).mockRejectedValue(new ApiError(401, 'INVALID_CREDENTIALS', 'no'))
    renderPage()

    await userEvent.type(await screen.findByLabelText('البريد الإلكتروني'), 'x@y.ma')
    await userEvent.type(screen.getByLabelText('كلمة المرور'), 'wrong')
    await userEvent.click(screen.getByRole('button', { name: 'دخول' }))
    expect(await screen.findByText('البريد الإلكتروني أو كلمة المرور غير صحيحة.')).toBeInTheDocument()
  })

  it('verifies and redeems a code', async () => {
    vi.mocked(getCurrentStaff).mockResolvedValue(staff)
    vi.mocked(getDiscount).mockResolvedValue(valid)
    vi.mocked(redeemDiscount).mockResolvedValue({ ...valid, status: 'used', usedAt: '2026-12-15T10:00:00.000Z' })
    renderPage()

    await userEvent.type(await screen.findByLabelText('كود الخصم'), 'dn-7kq2xm')
    await userEvent.click(screen.getByRole('button', { name: 'تحقق' }))
    expect(await screen.findByText('✅ الكود صالح')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'تطبيق الخصم (تعليمه كمستعمل)' }))
    expect(await screen.findByText('✅ تم تطبيق الخصم وتعليم الكود كمستعمل')).toBeInTheDocument()
    expect(redeemDiscount).toHaveBeenCalledWith('DN-7KQ2XM')
  })

  it('shows used and unknown codes', async () => {
    vi.mocked(getCurrentStaff).mockResolvedValue(staff)
    vi.mocked(getDiscount)
      .mockResolvedValueOnce({ ...valid, status: 'used' })
      .mockRejectedValueOnce(new ApiError(404, 'CODE_NOT_FOUND', 'no'))
    renderPage()

    await userEvent.type(await screen.findByLabelText('كود الخصم'), 'DN-7KQ2XM')
    await userEvent.click(screen.getByRole('button', { name: 'تحقق' }))
    expect(await screen.findByText('⛔ الكود مستعمل من قبل')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'تحقق' }))
    expect(await screen.findByText('❓ الكود غير موجود')).toBeInTheDocument()
  })

  it('returns to the login form when the session expires', async () => {
    vi.mocked(getCurrentStaff).mockResolvedValue(staff)
    vi.mocked(getDiscount).mockRejectedValue(new ApiError(401, 'UNAUTHENTICATED', 'no'))
    renderPage()

    await userEvent.type(await screen.findByLabelText('كود الخصم'), 'DN-7KQ2XM')
    await userEvent.click(screen.getByRole('button', { name: 'تحقق' }))
    expect(await screen.findByRole('heading', { name: 'دخول الموظفين' })).toBeInTheDocument()
  })
})

describe('AdminPage in demo mode', () => {
  afterEach(() => vi.unstubAllEnvs())

  it('explains that staff tools need the server and does not call the API', async () => {
    vi.stubEnv('VITE_DEMO_MODE', 'true')
    renderPage()
    expect(await screen.findByRole('heading', { name: 'نسخة تجريبية' })).toBeInTheDocument()
    expect(getCurrentStaff).not.toHaveBeenCalled()
  })
})
