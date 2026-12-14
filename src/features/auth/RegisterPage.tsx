import { zodResolver } from '@hookform/resolvers/zod'
import { Alert, Button, Card, Form, Input, Typography } from 'antd'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { getApiErrorMessage } from '../../lib/apiError'
import { authApi } from './authApi'
import { registerSchema } from './authSchemas'
import type { RegisterValues } from './authSchemas'

export function RegisterPage() {
  const navigate = useNavigate()
  const [serverError, setServerError] = useState('')
  const { control, handleSubmit, formState: { errors, isSubmitting } } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { userName: '', email: '', password: '', confirmPassword: '' },
  })

  const onSubmit = handleSubmit(async (values) => {
    setServerError('')
    try {
      const { userName, email, password } = registerSchema.parse(values)
      await authApi.register({ userName, email, password })
      navigate('/login', { replace: true, state: { registered: true } })
    } catch (error) {
      setServerError(getApiErrorMessage(error))
    }
  })

  return (
    <Card className="mx-auto max-w-md">
      <Typography.Title level={2}>Đăng ký</Typography.Title>
      {serverError && <Alert type="error" showIcon message={serverError} className="mb-4" />}
      <form onSubmit={onSubmit} noValidate>
        <Form.Item label="Tên người dùng" layout="vertical" validateStatus={errors.userName ? 'error' : undefined} help={errors.userName?.message}>
          <Controller name="userName" control={control} render={({ field }) => <Input {...field} autoComplete="username" />} />
        </Form.Item>
        <Form.Item label="Email" layout="vertical" validateStatus={errors.email ? 'error' : undefined} help={errors.email?.message}>
          <Controller name="email" control={control} render={({ field }) => <Input {...field} autoComplete="email" />} />
        </Form.Item>
        <Form.Item label="Mật khẩu" layout="vertical" validateStatus={errors.password ? 'error' : undefined} help={errors.password?.message}>
          <Controller name="password" control={control} render={({ field }) => <Input.Password {...field} autoComplete="new-password" />} />
        </Form.Item>
        <Form.Item label="Xác nhận mật khẩu" layout="vertical" validateStatus={errors.confirmPassword ? 'error' : undefined} help={errors.confirmPassword?.message}>
          <Controller name="confirmPassword" control={control} render={({ field }) => <Input.Password {...field} autoComplete="new-password" />} />
        </Form.Item>
        <Button type="primary" htmlType="submit" loading={isSubmitting} block>Đăng ký</Button>
      </form>
      <Typography.Paragraph className="mt-4">Đã có tài khoản? <Link to="/login">Đăng nhập</Link></Typography.Paragraph>
    </Card>
  )
}
