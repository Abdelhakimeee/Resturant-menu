import type { RouteObject } from 'react-router'
import MainLayout from './layouts/MainLayout'
import AdminPage from './pages/AdminPage'
import ContactPage from './pages/ContactPage'
import HomePage from './pages/HomePage'
import MenuPage from './pages/MenuPage'
import NotFoundPage from './pages/NotFoundPage'
import ReviewPage from './pages/ReviewPage'

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'menu', element: <MenuPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'review', element: <ReviewPage /> },
      { path: 'admin', element: <AdminPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]
