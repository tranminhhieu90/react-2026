import { Avatar, Button, Drawer } from 'antd'
import { BookOpen, ChevronRight, LayoutDashboard, LogOut, Menu, Users } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { LanguageSelect } from '../../shared/components/LanguageSelect'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { authApi } from '../auth/authApi'
import { clearAuthSession } from '../auth/authSession'
import { useAuthStore } from '../auth/authStore'
import './AdminLayout.scss'

type SidebarProps = {
  onNavigate?: () => void
  onLogout: () => void
  loggingOut: boolean
  userName?: string
  email?: string
}

function Sidebar({ onNavigate, onLogout, loggingOut, userName, email }: SidebarProps) {
  const { t } = useTranslation()
  return (
    <div className="admin-shell__sidebar-inner">
      <Link to="/admin" onClick={onNavigate} className="admin-shell__brand">
        <span className="admin-shell__brand-mark" aria-hidden="true">R</span>
        <span><strong>REACT</strong> DASHBOARD</span>
      </Link>
      <nav className="admin-shell__side-nav" aria-label={t('admin.navigation')}>
        <span className="admin-shell__nav-label">{t('admin.menu')}</span>
        <NavLink to="/admin" end onClick={onNavigate} className={({ isActive }) => isActive ? 'admin-shell__nav-item is-active' : 'admin-shell__nav-item'}>
          <LayoutDashboard size={18} strokeWidth={1.8} aria-hidden="true" /><span>{t('admin.overview')}</span>
        </NavLink>
        <NavLink to="/admin/users" onClick={onNavigate} className={({ isActive }) => isActive ? 'admin-shell__nav-item is-active' : 'admin-shell__nav-item'}>
          <Users size={18} strokeWidth={1.8} aria-hidden="true" /><span>{t('user')}</span>
        </NavLink>
        <NavLink to="/admin/lessons/topics" onClick={onNavigate} className={({ isActive }) => isActive ? 'admin-shell__nav-item is-active' : 'admin-shell__nav-item'}>
          <BookOpen size={18} strokeWidth={1.8} aria-hidden="true" /><span>{t('topics.title')}</span>
        </NavLink>
      </nav>
      <div className="admin-shell__sidebar-bottom">
        <div className="admin-shell__sidebar-profile">
          <Avatar className="admin-shell__avatar">{userName?.charAt(0).toUpperCase() ?? 'A'}</Avatar>
          <div><strong>{userName ?? t('admin')}</strong><span>{email}</span></div>
        </div>
        <Button type="text" onClick={onLogout} loading={loggingOut} className="admin-shell__logout">
          <LogOut size={18} strokeWidth={1.8} aria-hidden="true" /> {t('logout')}
        </Button>
      </div>
    </div>
  )
}

export function AdminLayout() {
  const { t } = useTranslation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)
  const user = useAuthStore((state) => state.user)
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const pageName = pathname === '/admin'
    ? t('admin.overview')
    : pathname.startsWith('/admin/lessons/topics')
      ? t('topics.title')
      : t('users.title')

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
        title={t('admin.navigation')}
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
            aria-label={t('admin.openMenu')}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={20} aria-hidden="true" />
          </Button>
          <div className="admin-shell__breadcrumb">{t('admin.breadcrumb')} <ChevronRight size={14} aria-hidden="true" /> <strong>{pageName}</strong></div>
          <div className="admin-shell__language"><LanguageSelect /></div>
          <div className="admin-shell__top-profile">
            <Avatar className="admin-shell__avatar">{user?.userName?.charAt(0).toUpperCase() ?? 'A'}</Avatar>
            <span>{user?.userName ?? t('admin')}</span>
          </div>
        </header>
        <div className="admin-shell__content">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
