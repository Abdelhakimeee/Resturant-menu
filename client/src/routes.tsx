import type { RouteObject } from 'react-router'
import MainLayout from './layouts/MainLayout'
import ContactPage from './pages/ContactPage'
import HomePage from './pages/HomePage'
import MenuPage from './pages/MenuPage'
import NotFoundPage from './pages/NotFoundPage'
import ReservationPage from './pages/ReservationPage'

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'menu', element: <MenuPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'reservation', element: <ReservationPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]
