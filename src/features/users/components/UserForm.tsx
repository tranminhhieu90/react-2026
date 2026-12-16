import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { Alert, Form, Input, Modal } from 'antd'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Controller, useForm } from 'react-hook-form'
import { getCreateUserSchema, getUpdateUserFormSchema } from '../usersSchemas'
import type { CreateUserValues } from '../usersSchemas'
import type { User } from '../../../shared/types/user'
import { getApiErrorMessage } from '../../../shared/api/api-error'
import { usersApi } from '../api/users.api'
import './UserForm.scss'

type UserFormProps = {
  open: boolean
  user: User | null
  onClose: () => void
  onSaved: () => void
}

export function UserForm({ open, user, onClose, onSaved }: UserFormProps) {
  const { t, i18n } = useTranslation()
  const previousLanguage = useRef(i18n.language)
  const [serverError, setServerError] = useState<unknown>(null)
  const saveUser = useMutation({
    mutationFn: (values: CreateUserValues) => user
      ? usersApi.update(user.id, { email: values.email, userName: values.userName })
      : usersApi.create(values),
  })
  const { control, handleSubmit, trigger, formState: { errors, isSubmitting, isSubmitted } } = useForm<CreateUserValues>({
    resolver: zodResolver(user ? getUpdateUserFormSchema(t) : getCreateUserSchema(t)),
    defaultValues: { userName: '', email: '', password: '' },
  })

  useEffect(() => {
    if (previousLanguage.current === i18n.language) return
    previousLanguage.current = i18n.language
    if (isSubmitted || Object.keys(errors).length > 0) void trigger()
  }, [i18n.language, isSubmitted, errors, trigger])

  const onSubmit = handleSubmit(async (values) => {
    setServerError(null)
    try {
      await saveUser.mutateAsync({
        email: values.email.trim().toLowerCase(),
        userName: values.userName.trim(),
        password: values.password,
      })
      onSaved()
      onClose()
    } catch (error) {
      setServerError(error)
    }
  })

  return (
    <Modal title={user ? t('users.edit') : t('users.add')} className="users-form-modal" width={700} open={open} onCancel={onClose} onOk={() => void onSubmit()} okText={user ? t('save') : t('create')} okButtonProps={{ loading: isSubmitting }} cancelButtonProps={{ disabled: isSubmitting }} closable={!isSubmitting} maskClosable={!isSubmitting}>
      {serverError !== null && <Alert type="error" showIcon message={getApiErrorMessage(serverError)} className="mb-4" />}
      <form onSubmit={onSubmit} noValidate>
        <div className="users-form-modal__grid">
          <Form.Item label={t('username')} htmlFor="user-form-username" layout="vertical" validateStatus={errors.userName ? 'error' : undefined} help={errors.userName?.message}>
            <Controller name="userName" control={control} render={({ field }) => <Input {...field} id="user-form-username" size="large" autoComplete="username" placeholder={t('users.enterName')} />} />
          </Form.Item>
          <Form.Item label={t('email')} htmlFor="user-form-email" layout="vertical" validateStatus={errors.email ? 'error' : undefined} help={errors.email?.message}>
            <Controller name="email" control={control} render={({ field }) => <Input {...field} id="user-form-email" type="email" size="large" autoComplete="email" placeholder={t('auth.emailPlaceholder')} />} />
          </Form.Item>
        </div>
        {!user && <Form.Item label={t('password')} htmlFor="user-form-password" layout="vertical" validateStatus={errors.password ? 'error' : undefined} help={errors.password?.message}>
          <Controller name="password" control={control} render={({ field }) => <Input.Password {...field} id="user-form-password" size="large" autoComplete="new-password" placeholder={t('auth.enterPassword')} />} />
        </Form.Item>}
      </form>
    </Modal>
  )
}
