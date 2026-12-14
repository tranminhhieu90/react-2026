import { zodResolver } from '@hookform/resolvers/zod'
import { Alert, Button, Card, Form, Input, Typography } from 'antd'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { getApiErrorMessage } from '../../lib/apiError'
import { authApi } from './authApi'
import { loginSchema } from './authSchemas'
import type { LoginValues } from './authSchemas'
import { setAuthSession } from './authSession'

export function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const routeState = location.state as { from?: string; registered?: boolean } | null
  const [serverError, setServerError] = useState('')
  const { control, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })

  const onSubmit = handleSubmit(async (values) => {
    setServerError('')
    try {
      const data = await authApi.login(loginSchema.parse(values))
      setAuthSession(data)
      const destination = data.user.role === 'admin' && routeState?.from?.startsWith('/admin/users')
        ? routeState.from
        : data.user.role === 'admin' ? '/admin/users' : '/'
      navigate(destination, { replace: true })
    } catch (error) {
      setServerError(getApiErrorMessage(error))
    }
  })

  return (
    <Card className="mx-auto max-w-md">
      <Typography.Title level={2}>Đăng nhập</Typography.Title>
      {routeState?.registered && <Alert type="success" showIcon message="Đăng ký thành công. Hãy đăng nhập." className="mb-4" />}
      {serverError && <Alert type="error" showIcon message={serverError} className="mb-4" />}
      <form onSubmit={onSubmit} noValidate>
        <Form.Item label="Email" layout="vertical" validateStatus={errors.email ? 'error' : undefined} help={errors.email?.message}>
          <Controller name="email" control={control} render={({ field }) => <Input {...field} autoComplete="email" />} />
        </Form.Item>
        <Form.Item label="Mật khẩu" layout="vertical" validateStatus={errors.password ? 'error' : undefined} help={errors.password?.message}>
          <Controller name="password" control={control} render={({ field }) => <Input.Password {...field} autoComplete="current-password" />} />
        </Form.Item>
        <Button type="primary" htmlType="submit" loading={isSubmitting} block>Đăng nhập</Button>
      </form>
      <Typography.Paragraph className="mt-4">Chưa có tài khoản? <Link to="/register">Đăng ký</Link></Typography.Paragraph>
    </Card>
  )
}
