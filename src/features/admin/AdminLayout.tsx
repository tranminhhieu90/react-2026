import { Avatar, Button, Drawer } from 'antd'
import { useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { authApi } from '../auth/authApi'
import { clearAuthSession } from '../auth/authSession'
import { useAuthStore } from '../auth/authStore'
import './AdminLayout.scss'

function DashboardIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>
}

function UsersIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3" /><path d="M3 20v-2a6 6 0 0 1 12 0v2H3Z" /><path d="M17 5a3 3 0 0 1 0 6m1 4a5 5 0 0 1 3 5" /></svg>
}

function LogoutIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5" /><path d="M14 8l4 4-4 4m4-4H9" /></svg>
}

type SidebarProps = {
  onNavigate?: () => void
  onLogout: () => void
  loggingOut: boolean
  userName?: string
  email?: string
}

function Sidebar({ onNavigate, onLogout, loggingOut, userName, email }: SidebarProps) {
  return (
    <div className="admin-shell__sidebar-inner">
      <Link to="/admin" onClick={onNavigate} className="admin-shell__brand">
        <span className="admin-shell__brand-mark" aria-hidden="true">R</span>
        <span><strong>REACT</strong> DASHBOARD</span>
      </Link>
      <nav className="admin-shell__side-nav" aria-label="Điều hướng quản trị">
        <span className="admin-shell__nav-label">MENU</span>
        <NavLink to="/admin" end onClick={onNavigate} className={({ isActive }) => isActive ? 'admin-shell__nav-item is-active' : 'admin-shell__nav-item'}>
          <DashboardIcon /><span>Tổng quan</span>
        </NavLink>
        <NavLink to="/admin/users" onClick={onNavigate} className={({ isActive }) => isActive ? 'admin-shell__nav-item is-active' : 'admin-shell__nav-item'}>
          <UsersIcon /><span>Người dùng</span>
        </NavLink>
      </nav>
      <div className="admin-shell__sidebar-bottom">
        <div className="admin-shell__sidebar-profile">
          <Avatar className="admin-shell__avatar">{userName?.charAt(0).toUpperCase() ?? 'A'}</Avatar>
          <div><strong>{userName ?? 'Quản trị viên'}</strong><span>{email}</span></div>
        </div>
        <Button type="text" onClick={onLogout} loading={loggingOut} className="admin-shell__logout">
          <LogoutIcon /> Đăng xuất
        </Button>
      </div>
    </div>
  )
}

export function AdminLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)
  const user = useAuthStore((state) => state.user)
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const pageName = pathname === '/admin' ? 'Tổng quan' : 'Người dùng'

  async function logout() {
    setLoggingOut(true)
    await authApi.logout().catch(() => undefined)
    clearAuthSession()
    setMenuOpen(false)
    setLoggingOut(false)
    navigate('/login', { replace: true })
  }

  const sidebarProps = {
    onLogout: () => void logout(),
    loggingOut,
    userName: user?.userName,
    email: user?.email,
  }

  return (
    <div className="admin-shell">
      <aside className="admin-shell__sidebar">
        <Sidebar {...sidebarProps} />
      </aside>
      <Drawer
        placement="left"
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        width={272}
        title="Điều hướng quản trị"
        className="admin-shell__drawer"
        styles={{ body: { padding: 0 } }}
      >
        <Sidebar {...sidebarProps} onNavigate={() => setMenuOpen(false)} />
      </Drawer>

      <div className="admin-shell__right">
        <header className="admin-shell__topbar">
          <Button
            type="text"
            className="admin-shell__menu-button"
            aria-label="Mở menu quản trị"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <span aria-hidden="true">☰</span>
          </Button>
          <div className="admin-shell__breadcrumb">Quản trị <span aria-hidden="true">›</span> <strong>{pageName}</strong></div>
          <div className="admin-shell__top-profile">
            <Avatar className="admin-shell__avatar">{user?.userName?.charAt(0).toUpperCase() ?? 'A'}</Avatar>
            <span>{user?.userName ?? 'Quản trị viên'}</span>
          </div>
        </header>
        <div className="admin-shell__content">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
