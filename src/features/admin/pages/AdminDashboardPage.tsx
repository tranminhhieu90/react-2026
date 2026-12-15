import { useQuery } from '@tanstack/react-query'
import { Alert, Avatar, Button, Card, Skeleton, Tag } from 'antd'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { getApiErrorMessage } from '../../../shared/api/apiError'
import { useAuthStore } from '../../auth/authStore'
import { usersApi } from '../../users/usersApi'
import './AdminDashboardPage.scss'

export function AdminDashboardPage() {
  const { t } = useTranslation()
  const admin = useAuthStore((state) => state.user)
  const usersQuery = useQuery({
    queryKey: ['users', { page: 1, limit: 5, name: '' }],
    queryFn: () => usersApi.list({ page: 1, limit: 5, name: '' }),
    retry: false,
  })

  return (
    <div className="admin-dashboard">
      <div className="admin-dashboard__heading">
        <div>
          <span className="admin-dashboard__eyebrow">{t('admin.dashboardEyebrow')}</span>
          <h1>{t('admin.overview')}</h1>
          <p>{t('admin.welcome', { name: admin?.userName ?? t('admin') })}</p>
        </div>
        <Link to="/admin/users" className="admin-dashboard__manage">{t('admin.manageUsers')} <span aria-hidden="true">→</span></Link>
      </div>

      <div className="admin-dashboard__summary">
        <Card className="admin-dashboard__card admin-dashboard__stat">
          <span className="admin-dashboard__label">{t('admin.totalUsers')}</span>
          {usersQuery.isPending
            ? <Skeleton.Input active size="large" />
            : <strong className="admin-dashboard__total">{usersQuery.isError ? '—' : usersQuery.data?.meta?.total ?? '—'}</strong>}
          <p>{t('admin.totalDescription')}</p>
        </Card>
        <Card className="admin-dashboard__card admin-dashboard__account-card">
          <span className="admin-dashboard__label">{t('admin.yourAccount')}</span>
          <div className="admin-dashboard__account">
            <Avatar size={48} className="admin-dashboard__avatar">{admin?.userName?.charAt(0).toUpperCase() ?? 'A'}</Avatar>
            <div><strong>{admin?.userName ?? t('admin')}</strong><span>{admin?.email}</span></div>
          </div>
          <Tag color="blue">{t('admin')}</Tag>
        </Card>
      </div>

      <Card className="admin-dashboard__card admin-dashboard__users">
        <div className="admin-dashboard__section-head">
          <div>
            <h2>{t('users.title')}</h2>
            <p>{t('admin.listDescription')}</p>
          </div>
          <Link to="/admin/users">{t('admin.viewAll')} <span aria-hidden="true">→</span></Link>
        </div>
        {usersQuery.isPending && <Skeleton active paragraph={{ rows: 4 }} />}
        {usersQuery.isError && (
          <Alert
            type="error"
            showIcon
            message={getApiErrorMessage(usersQuery.error)}
            action={<Button size="small" onClick={() => void usersQuery.refetch()}>{t('retry')}</Button>}
          />
        )}
        {usersQuery.isSuccess && usersQuery.data.data.length === 0 && (
          <div className="admin-dashboard__empty">{t('admin.noUsers')}</div>
        )}
        {usersQuery.isSuccess && usersQuery.data.data.length > 0 && (
          <ul className="admin-dashboard__list">
            {usersQuery.data.data.map((user) => (
              <li key={user.id}>
                <Avatar className="admin-dashboard__list-avatar">{user.userName.charAt(0).toUpperCase()}</Avatar>
                <div className="admin-dashboard__user-info"><strong>{user.userName}</strong><span>{user.email}</span></div>
                <Tag color={user.role === 'admin' ? 'blue' : 'default'}>{user.role === 'admin' ? t('admin') : t('user')}</Tag>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  )
}
