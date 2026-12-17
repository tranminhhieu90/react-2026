import { zodResolver } from '@hookform/resolvers/zod'
import { Alert, Button } from 'antd'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useForm } from 'react-hook-form'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { FormInput, FormPassword } from '../../../components/form'
import { getApiErrorMessage } from '../../../shared/api/api-error'
import { authApi } from '../authApi'
import { getPostLoginPath } from '../authRoutes'
import { AuthLayout } from '../components/AuthLayout'
import { getLoginSchema } from '../authSchemas'
import type { LoginValues } from '../authSchemas'
import { setAuthSession } from '../authSession'

export function LoginPage() {
  const { t, i18n } = useTranslation()
  const previousLanguage = useRef(i18n.language)
  const schema = getLoginSchema(t)
  const navigate = useNavigate()
  const location = useLocation()
  const routeState = location.state as { from?: string; registered?: boolean } | null
  const [serverError, setServerError] = useState<unknown>(null)
  const { control, handleSubmit, trigger, formState: { errors, isSubmitting, isSubmitted } } = useForm<LoginValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', password: '' },
  })

  useEffect(() => {
    if (previousLanguage.current === i18n.language) return
    previousLanguage.current = i18n.language
    if (isSubmitted || Object.keys(errors).length > 0) void trigger()
  }, [i18n.language, isSubmitted, errors, trigger])

  const onSubmit = handleSubmit(async (values) => {
    setServerError(null)
    try {
      const data = await authApi.login(schema.parse(values))
      setAuthSession(data)
      const destination = getPostLoginPath(data.user.role, routeState?.from)
      navigate(destination, { replace: true })
    } catch (error) {
      setServerError(error)
    }
  })

  return (
    <AuthLayout eyebrow={t('auth.welcomeBack')} title={t('login')} description={t('auth.loginDescription')}>
      {routeState?.registered && <Alert type="success" showIcon message={t('auth.registerSuccess')} className="mb-4" />}
      {serverError !== null && <Alert type="error" showIcon message={getApiErrorMessage(serverError)} className="mb-4" />}
      <form onSubmit={onSubmit} noValidate>
        <FormInput name="email" control={control} label={t('email')} id="login-email" type="email" size="large" autoComplete="email" placeholder={t('auth.emailPlaceholder')} />
        <FormPassword name="password" control={control} label={t('password')} id="login-password" size="large" autoComplete="current-password" placeholder={t('auth.enterPassword')} />
        <Button type="primary" htmlType="submit" size="large" loading={isSubmitting} block className="auth-shell__submit">{t('login')}</Button>
      </form>
      <p className="auth-shell__footer">{t('auth.noAccount')} <Link to="/register">{t('register')}</Link></p>
    </AuthLayout>
  )
}
