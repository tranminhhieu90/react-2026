import type { RouteObject } from 'react-router-dom'
import { AdminDashboardPage } from '../../features/admin/AdminDashboardPage'
import { AdminLayout } from '../../features/admin/AdminLayout'
import { RequireAdmin } from '../../features/auth/RequireAdmin'
import { UsersPage } from '../../features/users/UsersPage'

export const privateRoutes: RouteObject[] = [
  {
    element: <RequireAdmin />,
    children: [
      {
        element: <AdminLayout />,
        children: [
          { path: 'admin', element: <AdminDashboardPage /> },
          { path: 'admin/users', element: <UsersPage /> },
        ],
      },
    ],
  },
]
