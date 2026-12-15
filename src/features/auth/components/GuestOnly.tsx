import { Spin } from 'antd'
import { Navigate, Outlet } from 'react-router-dom'
import { getDashboardPath } from '../authRoutes'
import { useAuthStore } from '../authStore'

export function GuestOnly() {
  const status = useAuthStore((state) => state.status)
  const user = useAuthStore((state) => state.user)

  if (status === 'loading') {
    return <div className="flex min-h-screen items-center justify-center"><Spin description="Đang kiểm tra phiên đăng nhập" /></div>
  }
  if (status === 'authenticated' && user) {
    return <Navigate to={getDashboardPath(user.role)} replace />
  }
  return <Outlet />
}
