import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { Alert, Form, Input, Modal } from 'antd'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { createUserSchema, updateUserFormSchema } from '../usersSchemas'
import type { CreateUserValues } from '../usersSchemas'
import type { User } from '../../../shared/types/user'
import { getApiErrorMessage } from '../../../shared/api/apiError'
import { usersApi } from '../usersApi'
import './UserForm.scss'

type UserFormProps = {
  open: boolean
  user: User | null
  onClose: () => void
  onSaved: () => void
}

export function UserForm({ open, user, onClose, onSaved }: UserFormProps) {
  const [serverError, setServerError] = useState('')
  const saveUser = useMutation({
    mutationFn: (values: CreateUserValues) => user
      ? usersApi.update(user.id, { email: values.email, userName: values.userName })
      : usersApi.create(values),
  })
  const { control, handleSubmit, formState: { errors, isSubmitting } } = useForm<CreateUserValues>({
    resolver: zodResolver(user ? updateUserFormSchema : createUserSchema),
    defaultValues: { userName: '', email: '', password: '' },
  })

  const onSubmit = handleSubmit(async (values) => {
    setServerError('')
    try {
      await saveUser.mutateAsync({
        email: values.email.trim().toLowerCase(),
        userName: values.userName.trim(),
        password: values.password,
      })
      onSaved()
      onClose()
    } catch (error) {
      setServerError(getApiErrorMessage(error))
    }
  })

  return (
    <Modal title={user ? 'Sửa người dùng' : 'Thêm người dùng'} className="users-form-modal" width={700} open={open} onCancel={onClose} onOk={() => void onSubmit()} okText={user ? 'Lưu' : 'Tạo'} okButtonProps={{ loading: isSubmitting }} cancelButtonProps={{ disabled: isSubmitting }} closable={!isSubmitting} maskClosable={!isSubmitting}>
      {serverError && <Alert type="error" showIcon message={serverError} className="mb-4" />}
      <form onSubmit={onSubmit} noValidate>
        <div className="users-form-modal__grid">
          <Form.Item label="Tên người dùng" htmlFor="user-form-username" layout="vertical" validateStatus={errors.userName ? 'error' : undefined} help={errors.userName?.message}>
            <Controller name="userName" control={control} render={({ field }) => <Input {...field} id="user-form-username" size="large" autoComplete="username" placeholder="Nhập tên người dùng" />} />
          </Form.Item>
          <Form.Item label="Email" htmlFor="user-form-email" layout="vertical" validateStatus={errors.email ? 'error' : undefined} help={errors.email?.message}>
            <Controller name="email" control={control} render={({ field }) => <Input {...field} id="user-form-email" type="email" size="large" autoComplete="email" placeholder="ban@example.com" />} />
          </Form.Item>
        </div>
        {!user && <Form.Item label="Mật khẩu" htmlFor="user-form-password" layout="vertical" validateStatus={errors.password ? 'error' : undefined} help={errors.password?.message}>
          <Controller name="password" control={control} render={({ field }) => <Input.Password {...field} id="user-form-password" size="large" autoComplete="new-password" placeholder="Nhập mật khẩu" />} />
        </Form.Item>}
      </form>
    </Modal>
  )
}
