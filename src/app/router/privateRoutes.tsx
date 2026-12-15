import type { RouteObject } from 'react-router-dom'
import { AdminDashboardPage } from '../../features/admin/AdminDashboardPage'
import { AdminLayout } from '../../features/admin/AdminLayout'
import { RequireAuth } from '../../features/auth/RequireAuth'
import { RequireRole } from '../../features/auth/RequireRole'
import { FormDemoRoute } from '../../features/form-demo/FormDemoRoute'
import { UserDashboardPage } from '../../features/user/UserDashboardPage'
import { UsersPage } from '../../features/users/UsersPage'

export const privateRoutes: RouteObject[] = [
  {
    element: <RequireAuth />,
    children: [
      { path: 'form-demo', element: <FormDemoRoute /> },
      {
        element: <RequireRole role="user" />,
        children: [{ path: 'dashboard', element: <UserDashboardPage /> }],
      },
      {
        element: <RequireRole role="admin" />,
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
    ],
  },
]
