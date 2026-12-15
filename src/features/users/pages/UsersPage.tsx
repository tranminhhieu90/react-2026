import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Alert, Button, Card, Input, Popconfirm, Space, Table } from 'antd'
import type { TableProps } from 'antd'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router-dom'
import { getApiErrorMessage } from '../../../shared/api/apiError'
import { useAuthStore } from '../../auth/authStore'
import type { User } from '../../../shared/types/user'
import { UserForm } from '../components/UserForm'
import { usersApi } from '../usersApi'
import './UsersPage.scss'

export function UsersPage() {
  const { t } = useTranslation()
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
    { title: t('username'), dataIndex: 'userName', key: 'userName' },
    { title: t('email'), dataIndex: 'email', key: 'email' },
    { title: t('role'), dataIndex: 'role', key: 'role' },
    {
      title: t('actions'), key: 'actions', render: (_, user) => user.role === 'user' ? (
        <Space>
          <Button onClick={() => { setEditingUser(user); setFormOpen(true) }}>{t('edit')}</Button>
          <Popconfirm title={t('users.confirmDelete', { name: user.userName })} description={t('users.deleteDescription')} okText={t('delete')} cancelText={t('cancel')} onConfirm={() => removeUser.mutate(user.id)}>
            <Button danger loading={removeUser.isPending && removeUser.variables === user.id}>{t('delete')}</Button>
          </Popconfirm>
        </Space>
      ) : user.id === currentUser?.id ? t('users.currentAccount') : t('admin'),
    },
  ]

  return (
    <div className="users-page">
      <div className="users-page__heading">
        <div>
          <span className="users-page__eyebrow">{t('users.eyebrow')}</span>
          <h1>{t('users.title')}</h1>
          <p>{t('users.description')}</p>
        </div>
        <Button type="primary" size="large" onClick={() => { setEditingUser(null); setFormOpen(true) }}>{t('users.add')}</Button>
      </div>

      <Card className="users-page__card">
        <div className="users-page__card-head">
          <div>
            <h2>{t('users.list')}</h2>
            <p>{t('users.listDescription')}</p>
          </div>
          <form
            className="users-page__search"
            onSubmit={(event) => { event.preventDefault(); setSearchParams({ page: '1', ...(searchInput.trim() ? { name: searchInput.trim() } : {}) }) }}
          >
            <Input aria-label={t('users.searchName')} placeholder={t('users.searchName')} value={searchInput} onChange={(event) => setSearchInput(event.target.value)} />
            <Button htmlType="submit">{t('search')}</Button>
          </form>
        </div>

        {usersQuery.isError && <Alert type="error" showIcon message={getApiErrorMessage(usersQuery.error)} action={<Button size="small" onClick={() => void usersQuery.refetch()}>{t('retry')}</Button>} className="users-page__alert" />}
        {removeUser.isError && <Alert type="error" showIcon message={getApiErrorMessage(removeUser.error)} className="users-page__alert" />}
        <Table<User>
          rowKey="id"
          columns={columns}
          dataSource={usersQuery.data?.data ?? []}
          loading={usersQuery.isPending}
          locale={{ emptyText: t('users.empty') }}
          scroll={{ x: 700 }}
          pagination={{
            current: page,
            pageSize: limit,
            total: usersQuery.data?.meta?.total ?? 0,
            showSizeChanger: false,
            onChange: (nextPage) => setSearchParams({ page: String(nextPage), ...(name ? { name } : {}) }),
          }}
        />
      </Card>

      {formOpen && <UserForm open={formOpen} user={editingUser} onClose={() => setFormOpen(false)} onSaved={() => void queryClient.invalidateQueries({ queryKey: ['users'] })} />}
    </div>
  )
}
