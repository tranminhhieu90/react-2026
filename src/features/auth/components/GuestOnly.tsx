import { Spin } from 'antd'
import { useTranslation } from 'react-i18next'
import { Navigate, Outlet } from 'react-router-dom'
import { getDashboardPath } from '../authRoutes'
import { useAuthStore } from '../authStore'

export function GuestOnly() {
  const { t } = useTranslation()
  const status = useAuthStore((state) => state.status)
  const user = useAuthStore((state) => state.user)

  if (status === 'loading') {
    return <div className="flex min-h-screen items-center justify-center"><Spin description={t('auth.checkingSession')} /></div>
  }
  if (status === 'authenticated' && user) {
    return <Navigate to={getDashboardPath(user.role)} replace />
  }
  return <Outlet />
}
