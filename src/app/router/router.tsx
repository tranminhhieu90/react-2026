import { createBrowserRouter } from 'react-router-dom'
import App from '../App'
import { NotFoundPage } from '../../pages/NotFoundPage'
import { publicRoutes } from './publicRoutes'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [...publicRoutes, { path: '*', element: <NotFoundPage /> }],
  },
])
