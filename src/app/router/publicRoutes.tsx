import type { RouteObject } from 'react-router-dom'
import { FormDemoRoute } from '../../features/form-demo/FormDemoRoute'
import { GuestOnly } from '../../features/auth/GuestOnly'
import { LoginPage } from '../../features/auth/LoginPage'
import { RegisterPage } from '../../features/auth/RegisterPage'
import { HomePage } from '../../pages/HomePage'

export const publicRoutes: RouteObject[] = [
  { index: true, element: <HomePage /> },
  { path: 'form-demo', element: <FormDemoRoute /> },
  {
    element: <GuestOnly />,
    children: [
      { path: 'login', element: <LoginPage /> },
      { path: 'register', element: <RegisterPage /> },
    ],
  },
]
