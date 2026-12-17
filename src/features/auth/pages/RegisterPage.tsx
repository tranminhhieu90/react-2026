import { zodResolver } from '@hookform/resolvers/zod'
import { Alert, Button } from 'antd'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { FormInput, FormPassword } from '../../../components/form'
import { getApiErrorMessage } from '../../../shared/api/api-error'
import { authApi } from '../authApi'
import { AuthLayout } from '../components/AuthLayout'
import { getRegisterSchema } from '../authSchemas'
import type { RegisterValues } from '../authSchemas'

export function RegisterPage() {
  const { t, i18n } = useTranslation()
  const previousLanguage = useRef(i18n.language)
  const schema = getRegisterSchema(t)
  const navigate = useNavigate()
  const [serverError, setServerError] = useState<unknown>(null)
  const { control, handleSubmit, trigger, formState: { errors, isSubmitting, isSubmitted } } = useForm<RegisterValues>({
    resolver: zodResolver(schema),
    defaultValues: { userName: '', email: '', password: '', confirmPassword: '' },
  })

  useEffect(() => {
    if (previousLanguage.current === i18n.language) return
    previousLanguage.current = i18n.language
    if (isSubmitted || Object.keys(errors).length > 0) void trigger()
  }, [i18n.language, isSubmitted, errors, trigger])

  const onSubmit = handleSubmit(async (values) => {
    setServerError(null)
    try {
      const { userName, email, password } = schema.parse(values)
      await authApi.register({ userName, email, password })
      navigate('/login', { replace: true, state: { registered: true } })
    } catch (error) {
      setServerError(error)
    }
  })

  return (
    <AuthLayout eyebrow={t('auth.startHere')} title={t('auth.createAccount')} description={t('auth.registerDescription')}>
      {serverError !== null && <Alert type="error" showIcon message={getApiErrorMessage(serverError)} className="mb-4" />}
      <form onSubmit={onSubmit} noValidate>
        <FormInput name="userName" control={control} label={t('username')} id="register-username" size="large" autoComplete="username" placeholder={t('auth.displayName')} />
        <FormInput name="email" control={control} label={t('email')} id="register-email" type="email" size="large" autoComplete="email" placeholder={t('auth.emailPlaceholder')} />
        <FormPassword name="password" control={control} label={t('password')} id="register-password" size="large" autoComplete="new-password" placeholder={t('auth.createPassword')} />
        <FormPassword name="confirmPassword" control={control} label={t('auth.confirmPassword')} id="register-confirm-password" size="large" autoComplete="new-password" placeholder={t('auth.reenterPassword')} />
        <p className="mb-5 text-sm leading-6 text-slate-500">{t('auth.passwordHint')}</p>
        <Button type="primary" htmlType="submit" size="large" loading={isSubmitting} block className="auth-shell__submit">{t('register')}</Button>
      </form>
      <p className="auth-shell__footer">{t('auth.hasAccount')} <Link to="/login">{t('login')}</Link></p>
    </AuthLayout>
  )
}
