import { Card, Spin, Typography } from 'antd'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuthStore } from './authStore'

export function RequireAdmin() {
  const status = useAuthStore((state) => state.status)
  const user = useAuthStore((state) => state.user)
  const location = useLocation()

  if (status === 'loading') {
    return <div className="flex justify-center py-12"><Spin description="Đang kiểm tra phiên đăng nhập" /></div>
  }
  if (status === 'anonymous') {
    return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />
  }
  if (user?.role !== 'admin') {
    return <Card><Typography.Title level={2}>Không có quyền truy cập</Typography.Title></Card>
  }
  return <Outlet />
}
