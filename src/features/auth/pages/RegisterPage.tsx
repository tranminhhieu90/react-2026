import { zodResolver } from '@hookform/resolvers/zod'
import { Alert, Button, Form, Input } from 'antd'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { getApiErrorMessage } from '../../../shared/api/apiError'
import { authApi } from '../authApi'
import { AuthLayout } from '../components/AuthLayout'
import { registerSchema } from '../authSchemas'
import type { RegisterValues } from '../authSchemas'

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
    <AuthLayout eyebrow="Bắt đầu tại đây" title="Tạo tài khoản" description="Điền thông tin bên dưới để tạo tài khoản của bạn.">
      {serverError && <Alert type="error" showIcon message={serverError} className="mb-4" />}
      <form onSubmit={onSubmit} noValidate>
        <Form.Item label="Tên người dùng" htmlFor="register-username" layout="vertical" validateStatus={errors.userName ? 'error' : undefined} help={errors.userName?.message}>
          <Controller name="userName" control={control} render={({ field }) => <Input {...field} id="register-username" size="large" autoComplete="username" placeholder="Tên hiển thị của bạn" />} />
        </Form.Item>
        <Form.Item label="Email" htmlFor="register-email" layout="vertical" validateStatus={errors.email ? 'error' : undefined} help={errors.email?.message}>
          <Controller name="email" control={control} render={({ field }) => <Input {...field} id="register-email" type="email" size="large" autoComplete="email" placeholder="ban@example.com" />} />
        </Form.Item>
        <Form.Item label="Mật khẩu" htmlFor="register-password" layout="vertical" validateStatus={errors.password ? 'error' : undefined} help={errors.password?.message}>
          <Controller name="password" control={control} render={({ field }) => <Input.Password {...field} id="register-password" size="large" autoComplete="new-password" placeholder="Tạo mật khẩu" />} />
        </Form.Item>
        <Form.Item label="Xác nhận mật khẩu" htmlFor="register-confirm-password" layout="vertical" validateStatus={errors.confirmPassword ? 'error' : undefined} help={errors.confirmPassword?.message}>
          <Controller name="confirmPassword" control={control} render={({ field }) => <Input.Password {...field} id="register-confirm-password" size="large" autoComplete="new-password" placeholder="Nhập lại mật khẩu" />} />
        </Form.Item>
        <p className="mb-5 text-sm leading-6 text-slate-500">Mật khẩu cần 8–72 ký tự, gồm chữ hoa, chữ thường, số và ký tự đặc biệt.</p>
        <Button type="primary" htmlType="submit" size="large" loading={isSubmitting} block className="auth-shell__submit">Đăng ký</Button>
      </form>
      <p className="auth-shell__footer">Đã có tài khoản? <Link to="/login">Đăng nhập</Link></p>
    </AuthLayout>
  )
}
