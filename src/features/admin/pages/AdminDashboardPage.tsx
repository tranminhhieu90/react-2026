import { useQuery } from '@tanstack/react-query'
import { Alert, Avatar, Button, Card, Skeleton, Tag } from 'antd'
import { Link } from 'react-router-dom'
import { getApiErrorMessage } from '../../../shared/api/apiError'
import { useAuthStore } from '../../auth/authStore'
import { usersApi } from '../../users/usersApi'
import './AdminDashboardPage.scss'

export function AdminDashboardPage() {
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
          <span className="admin-dashboard__eyebrow">BẢNG ĐIỀU KHIỂN</span>
          <h1>Tổng quan</h1>
          <p>Chào mừng trở lại, {admin?.userName ?? 'quản trị viên'}.</p>
        </div>
        <Link to="/admin/users" className="admin-dashboard__manage">Quản lý người dùng <span aria-hidden="true">→</span></Link>
      </div>

      <div className="admin-dashboard__summary">
        <Card className="admin-dashboard__card admin-dashboard__stat">
          <span className="admin-dashboard__label">TỔNG NGƯỜI DÙNG</span>
          {usersQuery.isPending
            ? <Skeleton.Input active size="large" />
            : <strong className="admin-dashboard__total">{usersQuery.isError ? '—' : usersQuery.data?.meta?.total ?? '—'}</strong>}
          <p>Dữ liệu từ hệ thống quản lý người dùng.</p>
        </Card>
        <Card className="admin-dashboard__card admin-dashboard__account-card">
          <span className="admin-dashboard__label">TÀI KHOẢN CỦA BẠN</span>
          <div className="admin-dashboard__account">
            <Avatar size={48} className="admin-dashboard__avatar">{admin?.userName?.charAt(0).toUpperCase() ?? 'A'}</Avatar>
            <div><strong>{admin?.userName ?? 'Quản trị viên'}</strong><span>{admin?.email}</span></div>
          </div>
          <Tag color="blue">Quản trị viên</Tag>
        </Card>
      </div>

      <Card className="admin-dashboard__card admin-dashboard__users">
        <div className="admin-dashboard__section-head">
          <div>
            <h2>Người dùng</h2>
            <p>Một phần danh sách từ hệ thống.</p>
          </div>
          <Link to="/admin/users">Xem tất cả <span aria-hidden="true">→</span></Link>
        </div>
        {usersQuery.isPending && <Skeleton active paragraph={{ rows: 4 }} />}
        {usersQuery.isError && (
          <Alert
            type="error"
            showIcon
            message={getApiErrorMessage(usersQuery.error)}
            action={<Button size="small" onClick={() => void usersQuery.refetch()}>Thử lại</Button>}
          />
        )}
        {usersQuery.isSuccess && usersQuery.data.data.length === 0 && (
          <div className="admin-dashboard__empty">Chưa có người dùng nào.</div>
        )}
        {usersQuery.isSuccess && usersQuery.data.data.length > 0 && (
          <ul className="admin-dashboard__list">
            {usersQuery.data.data.map((user) => (
              <li key={user.id}>
                <Avatar className="admin-dashboard__list-avatar">{user.userName.charAt(0).toUpperCase()}</Avatar>
                <div className="admin-dashboard__user-info"><strong>{user.userName}</strong><span>{user.email}</span></div>
                <Tag color={user.role === 'admin' ? 'blue' : 'default'}>{user.role === 'admin' ? 'Admin' : 'Người dùng'}</Tag>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  )
}
