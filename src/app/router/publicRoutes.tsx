import type { RouteObject } from 'react-router-dom'
import { GuestOnly } from '../../features/auth/components/GuestOnly'
import { LoginPage } from '../../features/auth/pages/LoginPage'
import { RegisterPage } from '../../features/auth/pages/RegisterPage'
import { HomePage } from '../../pages/home/HomePage'

export const publicRoutes: RouteObject[] = [
  { index: true, element: <HomePage /> },
  {
    element: <GuestOnly />,
    children: [
      { path: 'login', element: <LoginPage /> },
      { path: 'register', element: <RegisterPage /> },
    ],
  },
]
