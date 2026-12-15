import { Card } from 'antd'
import { Link, Outlet } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { getDashboardPath } from '../authRoutes'
import { useAuthStore } from '../authStore'
import type { User } from '../../../shared/types/user'

type RequireRoleProps = {
  role: User['role']
}

export function RequireRole({ role }: RequireRoleProps) {
  const { t } = useTranslation()
  const user = useAuthStore((state) => state.user)

  if (user?.role !== role) {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-12">
        <Card className="mx-auto max-w-lg">
          <h1 className="mb-3 text-2xl font-bold text-slate-900">{t('auth.forbiddenTitle')}</h1>
          <p className="mb-6 text-slate-600">{t('auth.forbiddenDescription')}</p>
          <div className="flex flex-wrap gap-3">
            {user && <Link to={getDashboardPath(user.role)} className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white">{t('auth.backDashboard')}</Link>}
            <Link to="/" className="rounded-lg border border-slate-300 px-4 py-2 font-semibold text-slate-700">{t('home')}</Link>
          </div>
        </Card>
      </div>
    )
  }

  return <Outlet />
}
