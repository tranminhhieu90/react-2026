import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { Alert, Form, Input, Modal } from 'antd'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { createUserSchema, updateUserFormSchema } from '../auth/authSchemas'
import type { CreateUserValues } from '../auth/authSchemas'
import type { User } from '../auth/authTypes'
import { getApiErrorMessage } from '../../lib/apiError'
import { usersApi } from './usersApi'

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
    <Modal title={user ? 'Sửa người dùng' : 'Thêm người dùng'} open={open} onCancel={onClose} onOk={() => void onSubmit()} okText={user ? 'Lưu' : 'Tạo'} okButtonProps={{ loading: isSubmitting }} cancelButtonProps={{ disabled: isSubmitting }} closable={!isSubmitting} maskClosable={!isSubmitting}>
      {serverError && <Alert type="error" showIcon message={serverError} className="mb-4" />}
      <form onSubmit={onSubmit} noValidate>
        <Form.Item label="Tên người dùng" layout="vertical" validateStatus={errors.userName ? 'error' : undefined} help={errors.userName?.message}>
          <Controller name="userName" control={control} render={({ field }) => <Input {...field} autoComplete="username" />} />
        </Form.Item>
        <Form.Item label="Email" layout="vertical" validateStatus={errors.email ? 'error' : undefined} help={errors.email?.message}>
          <Controller name="email" control={control} render={({ field }) => <Input {...field} autoComplete="email" />} />
        </Form.Item>
        {!user && <Form.Item label="Mật khẩu" layout="vertical" validateStatus={errors.password ? 'error' : undefined} help={errors.password?.message}>
          <Controller name="password" control={control} render={({ field }) => <Input.Password {...field} autoComplete="new-password" />} />
        </Form.Item>}
      </form>
    </Modal>
  )
}
