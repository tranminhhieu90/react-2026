import { createBrowserRouter } from 'react-router-dom'
import App from '../App'
import { NotFoundPage } from '../../pages/not-found/NotFoundPage'
import { publicRoutes } from './publicRoutes'
import { privateRoutes } from './privateRoutes'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [...publicRoutes, ...privateRoutes, { path: '*', element: <NotFoundPage /> }],
  },
])
