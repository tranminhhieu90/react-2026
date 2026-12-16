import type { RouteObject } from 'react-router-dom'
import { AdminDashboardPage } from '../../features/admin/pages/AdminDashboardPage'
import { AdminLayout } from '../../features/admin/AdminLayout'
import { RequireAuth } from '../../features/auth/components/RequireAuth'
import { RequireRole } from '../../features/auth/components/RequireRole'
import { FormDemoRoute } from '../../features/form-demo/pages/FormDemoRoute'
import { UserDashboardPage } from '../../features/dashboard/pages/UserDashboardPage'
import { TopicsPage } from '../../features/lessons/pages/TopicsPage'
import { UsersPage } from '../../features/users/pages/UsersPage'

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
              { path: 'admin/lessons/topics', element: <TopicsPage /> },
            ],
          },
        ],
      },
    ],
  },
]
