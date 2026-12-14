import type { RouteObject } from 'react-router-dom'
import { RequireAdmin } from '../../features/auth/RequireAdmin'
import { UsersPage } from '../../features/users/UsersPage'

export const privateRoutes: RouteObject[] = [
  {
    element: <RequireAdmin />,
    children: [{ path: 'admin/users', element: <UsersPage /> }],
  },
]
