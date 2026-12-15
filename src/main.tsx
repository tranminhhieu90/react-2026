import './i18n'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'antd/dist/reset.css'
import './styles/tailwind.css'
import './styles/global.scss'
import { RouterProvider } from 'react-router-dom'
import { AppProviders } from './app/AppProviders.tsx'
import { router } from './app/router/router.tsx'
import { setupAuthInterceptors } from './features/auth/setupAuthInterceptors.ts'

setupAuthInterceptors()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProviders>
      <RouterProvider router={router} />
    </AppProviders>
  </StrictMode>,
)
