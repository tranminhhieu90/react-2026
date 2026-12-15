import { zodResolver } from '@hookform/resolvers/zod'
import { Alert, Button, Form, Input } from 'antd'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { getApiErrorMessage } from '../../../shared/api/apiError'
import { authApi } from '../authApi'
import { getPostLoginPath } from '../authRoutes'
import { AuthLayout } from '../components/AuthLayout'
import { loginSchema } from '../authSchemas'
import type { LoginValues } from '../authSchemas'
import { setAuthSession } from '../authSession'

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
      const destination = getPostLoginPath(data.user.role, routeState?.from)
      navigate(destination, { replace: true })
    } catch (error) {
      setServerError(getApiErrorMessage(error))
    }
  })

  return (
    <AuthLayout eyebrow="Chào mừng trở lại" title="Đăng nhập" description="Nhập thông tin tài khoản để tiếp tục.">
      {routeState?.registered && <Alert type="success" showIcon message="Đăng ký thành công. Hãy đăng nhập." className="mb-4" />}
      {serverError && <Alert type="error" showIcon message={serverError} className="mb-4" />}
      <form onSubmit={onSubmit} noValidate>
        <Form.Item label="Email" htmlFor="login-email" layout="vertical" validateStatus={errors.email ? 'error' : undefined} help={errors.email?.message}>
          <Controller name="email" control={control} render={({ field }) => <Input {...field} id="login-email" type="email" size="large" autoComplete="email" placeholder="ban@example.com" />} />
        </Form.Item>
        <Form.Item label="Mật khẩu" htmlFor="login-password" layout="vertical" validateStatus={errors.password ? 'error' : undefined} help={errors.password?.message}>
          <Controller name="password" control={control} render={({ field }) => <Input.Password {...field} id="login-password" size="large" autoComplete="current-password" placeholder="Nhập mật khẩu" />} />
        </Form.Item>
        <Button type="primary" htmlType="submit" size="large" loading={isSubmitting} block className="auth-shell__submit">Đăng nhập</Button>
      </form>
      <p className="auth-shell__footer">Chưa có tài khoản? <Link to="/register">Đăng ký</Link></p>
    </AuthLayout>
  )
}
