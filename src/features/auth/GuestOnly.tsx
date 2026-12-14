import { Spin } from 'antd'
import { Navigate, Outlet } from 'react-router-dom'
import { useAuthStore } from './authStore'

export function GuestOnly() {
  const status = useAuthStore((state) => state.status)
  const user = useAuthStore((state) => state.user)

  if (status === 'loading') {
    return <div className="flex justify-center py-12"><Spin description="Đang kiểm tra phiên đăng nhập" /></div>
  }
  if (status === 'authenticated') {
    return <Navigate to={user?.role === 'admin' ? '/admin/users' : '/'} replace />
  }
  return <Outlet />
}
