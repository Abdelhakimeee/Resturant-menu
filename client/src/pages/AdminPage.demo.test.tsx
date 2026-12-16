import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { DEMO_STAFF_LOGIN, submitDemoReview } from '../api/demo'
import { routes } from '../routes'

const renderPage = () =>
  render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: ['/admin'] })} />)

describe('AdminPage in demo mode', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.stubEnv('VITE_DEMO_MODE', 'true')
    vi.stubGlobal('fetch', vi.fn())
  })
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
  })

  it('shows the demo account and verifies a code from /review without the API', async () => {
    const { code } = await submitDemoReview({
      rating: 5,
      comment: '',
      phone: '0612345678',
      email: 'sara@gmail.com',
      consent: true,
    })
    renderPage()

    expect(await screen.findByText(DEMO_STAFF_LOGIN.email)).toBeInTheDocument()
    await userEvent.type(screen.getByLabelText('البريد الإلكتروني'), DEMO_STAFF_LOGIN.email)
    await userEvent.type(screen.getByLabelText('كلمة المرور'), DEMO_STAFF_LOGIN.password)
    await userEvent.click(screen.getByRole('button', { name: 'دخول' }))

    await userEvent.type(await screen.findByLabelText('كود الخصم'), code)
    await userEvent.click(screen.getByRole('button', { name: 'تحقق' }))
    expect(await screen.findByText('✅ الكود صالح')).toBeInTheDocument()
    expect(fetch).not.toHaveBeenCalled()
  })
})
