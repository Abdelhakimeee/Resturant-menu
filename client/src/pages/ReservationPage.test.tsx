import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { describe, expect, it } from 'vitest'
import { routes } from '../routes'
import { todayISO } from '../utils/validateReservation'

const renderPage = () =>
  render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: ['/reservation'] })} />)

describe('ReservationPage', () => {
  it('shows errors when the form is empty', async () => {
    renderPage()
    await userEvent.click(screen.getByRole('button', { name: 'تأكيد الحجز' }))
    expect(screen.getByText('المرجو إدخال الاسم الكامل.')).toBeInTheDocument()
  })

  it('shows a confirmation after a valid submit', async () => {
    renderPage()
    await userEvent.type(screen.getByLabelText('الاسم الكامل'), 'Sara')
    await userEvent.type(screen.getByLabelText('رقم الهاتف'), '0612345678')
    fireEvent.change(screen.getByLabelText('التاريخ'), { target: { value: todayISO() } })
    fireEvent.change(screen.getByLabelText('الساعة'), { target: { value: '20:00' } })
    await userEvent.click(screen.getByRole('button', { name: 'تأكيد الحجز' }))

    expect(screen.getByText('تم استلام طلب الحجز')).toBeInTheDocument()
  })
})
