import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Alert, Button, Card, Input, Popconfirm, Space, Table, Typography } from 'antd'
import type { TableProps } from 'antd'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { getApiErrorMessage } from '../../lib/apiError'
import { useAuthStore } from '../auth/authStore'
import type { User } from '../auth/authTypes'
import { UserForm } from './UserForm'
import { usersApi } from './usersApi'

export function UsersPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [searchInput, setSearchInput] = useState(searchParams.get('name') ?? '')
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [formOpen, setFormOpen] = useState(false)
  const currentUser = useAuthStore((state) => state.user)
  const queryClient = useQueryClient()
  const requestedPage = Number(searchParams.get('page'))
  const page = Number.isSafeInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1
  const limit = 20
  const name = searchParams.get('name') ?? ''

  const usersQuery = useQuery({
    queryKey: ['users', { page, limit, name }],
    queryFn: () => usersApi.list({ page, limit, name }),
    retry: false,
  })
  const removeUser = useMutation({
    mutationFn: usersApi.remove,
    onSuccess: () => {
      if (usersQuery.data?.data.length === 1 && page > 1) {
        setSearchParams({ page: String(page - 1), ...(name ? { name } : {}) })
      }
      void queryClient.invalidateQueries({ queryKey: ['users'] })
    },
  })

  const columns: TableProps<User>['columns'] = [
    { title: 'Tên người dùng', dataIndex: 'userName', key: 'userName' },
    { title: 'Email', dataIndex: 'email', key: 'email' },
    { title: 'Vai trò', dataIndex: 'role', key: 'role' },
    {
      title: 'Thao tác', key: 'actions', render: (_, user) => user.role === 'user' ? (
        <Space>
          <Button onClick={() => { setEditingUser(user); setFormOpen(true) }}>Sửa</Button>
          <Popconfirm title={`Xóa ${user.userName}?`} description="Người dùng này sẽ không thể đăng nhập." okText="Xóa" cancelText="Hủy" onConfirm={() => removeUser.mutate(user.id)}>
            <Button danger loading={removeUser.isPending && removeUser.variables === user.id}>Xóa</Button>
          </Popconfirm>
        </Space>
      ) : user.id === currentUser?.id ? 'Tài khoản hiện tại' : 'Admin',
    },
  ]

  return (
    <Card>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Typography.Title level={2} className="!mb-0">Quản lý người dùng</Typography.Title>
        <Button type="primary" onClick={() => { setEditingUser(null); setFormOpen(true) }}>Thêm người dùng</Button>
      </div>
      <form className="mb-4 flex max-w-md gap-2" onSubmit={(event) => { event.preventDefault(); setSearchParams({ page: '1', ...(searchInput.trim() ? { name: searchInput.trim() } : {}) }) }}>
        <Input aria-label="Tìm theo tên người dùng" placeholder="Tìm theo tên người dùng" value={searchInput} onChange={(event) => setSearchInput(event.target.value)} />
        <Button htmlType="submit">Tìm</Button>
      </form>
      {usersQuery.isError && <Alert type="error" showIcon message={getApiErrorMessage(usersQuery.error)} action={<Button size="small" onClick={() => void usersQuery.refetch()}>Thử lại</Button>} className="mb-4" />}
      {removeUser.isError && <Alert type="error" showIcon message={getApiErrorMessage(removeUser.error)} className="mb-4" />}
      <div className="overflow-x-auto">
        <Table<User> rowKey="id" columns={columns} dataSource={usersQuery.data?.data ?? []} loading={usersQuery.isPending} locale={{ emptyText: 'Chưa có người dùng' }} pagination={{ current: page, pageSize: limit, total: usersQuery.data?.meta?.total ?? 0, showSizeChanger: false, onChange: (nextPage) => setSearchParams({ page: String(nextPage), ...(name ? { name } : {}) }) }} />
      </div>
      {formOpen && <UserForm open={formOpen} user={editingUser} onClose={() => setFormOpen(false)} onSaved={() => void queryClient.invalidateQueries({ queryKey: ['users'] })} />}
    </Card>
  )
}
