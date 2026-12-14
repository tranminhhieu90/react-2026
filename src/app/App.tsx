import { Button, Spin } from 'antd'
import { useState } from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import { authApi } from '../features/auth/authApi'
import { clearAuthSession } from '../features/auth/authSession'
import { useAuthStore } from '../features/auth/authStore'

function App() {
  const navigate = useNavigate()
  const [loggingOut, setLoggingOut] = useState(false)
  const user = useAuthStore((state) => state.user)
  const status = useAuthStore((state) => state.status)

  async function logout() {
    setLoggingOut(true)
    await authApi.logout().catch(() => undefined)
    clearAuthSession()
    setLoggingOut(false)
    navigate('/login', { replace: true })
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <Link to="/" className="font-semibold">React 2026</Link>
          <nav className="flex items-center gap-3" aria-label="Điều hướng chính">
            {status === 'loading' && <Spin size="small" />}
            {status === 'anonymous' && <><Link to="/login">Đăng nhập</Link><Link to="/register">Đăng ký</Link></>}
            {status === 'authenticated' && <>
              <span>{user?.userName}</span>
              {user?.role === 'admin' && <Link to="/admin/users">Quản lý users</Link>}
              <Button onClick={() => void logout()} loading={loggingOut}>Đăng xuất</Button>
            </>}
          </nav>
        </header>
        <Outlet />
      </div>
    </main>
  )
}

export default App
