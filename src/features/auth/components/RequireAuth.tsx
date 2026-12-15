import { Spin } from 'antd'
import { useTranslation } from 'react-i18next'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuthStore } from '../authStore'

export function RequireAuth() {
  const { t } = useTranslation()
  const status = useAuthStore((state) => state.status)
  const location = useLocation()

  if (status === 'loading') {
    return <div className="flex min-h-screen items-center justify-center"><Spin description={t('auth.checkingSession')} /></div>
  }

  if (status === 'anonymous') {
    return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />
  }

  return <Outlet />
}
