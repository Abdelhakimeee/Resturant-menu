import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { describe, expect, it } from 'vitest'
import { routes } from '../routes'

const renderAt = (path: string) =>
  render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />)

describe('MenuPage', () => {
  it('shows every category by default', () => {
    renderAt('/menu')
    expect(screen.getByRole('heading', { name: 'المقبلات' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'المشروبات' })).toBeInTheDocument()
  })

  it('filters items by category', async () => {
    renderAt('/menu')
    await userEvent.click(screen.getByRole('button', { name: 'الحلويات' }))

    expect(screen.getByRole('heading', { name: 'الحلويات' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'المقبلات' })).not.toBeInTheDocument()
    expect(screen.getByText('كب كيك')).toBeInTheDocument()
  })
})
