import type { RouteObject } from 'react-router-dom'
import { FormDemoRoute } from '../../features/form-demo/FormDemoRoute'
import { HomePage } from '../../pages/HomePage'

export const publicRoutes: RouteObject[] = [
  { index: true, element: <HomePage /> },
  { path: 'form-demo', element: <FormDemoRoute /> },
]
