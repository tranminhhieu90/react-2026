import { zodResolver } from '@hookform/resolvers/zod'
import { Button, Card, Form, Input, Typography } from 'antd'
import { useEffect, useRef, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { z } from 'zod'
import { useTranslation } from 'react-i18next'
import { getDashboardPath } from '../../auth/authRoutes'
import { useAuthStore } from '../../auth/authStore'

function getExampleFormSchema(t: (key: string) => string) {
  return z.object({
    name: z.string().min(2, t('validation.nameMin')),
    email: z.email(t('validation.email')),
  })
}

type ExampleFormValues = z.infer<ReturnType<typeof getExampleFormSchema>>

export default function ExampleForm() {
  const { t, i18n } = useTranslation()
  const previousLanguage = useRef(i18n.language)
  const exampleFormSchema = getExampleFormSchema(t)
  const [submittedName, setSubmittedName] = useState('')
  const user = useAuthStore((state) => state.user)
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitted },
    trigger,
  } = useForm<ExampleFormValues>({
    resolver: zodResolver(exampleFormSchema),
    defaultValues: { name: '', email: '' },
  })

  useEffect(() => {
    if (previousLanguage.current === i18n.language) return
    previousLanguage.current = i18n.language
    if (isSubmitted || Object.keys(errors).length > 0) void trigger()
  }, [i18n.language, isSubmitted, errors, trigger])

  const onSubmit = (values: ExampleFormValues) => {
    setSubmittedName(values.name)
  }

  return (
    <Card>
      <Typography.Title level={2}>{t('form.title')}</Typography.Title>
      <Typography.Paragraph>
        {t('form.description')}
      </Typography.Paragraph>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <Form.Item
          label={t('form.name')}
          layout="vertical"
          validateStatus={errors.name ? 'error' : undefined}
          help={errors.name?.message}
        >
          <Controller
            name="name"
            control={control}
            render={({ field }) => <Input {...field} placeholder={t('form.namePlaceholder')} />}
          />
        </Form.Item>
        <Form.Item
          label="Email"
          layout="vertical"
          validateStatus={errors.email ? 'error' : undefined}
          help={errors.email?.message}
        >
          <Controller
            name="email"
            control={control}
            render={({ field }) => <Input {...field} placeholder={t('auth.emailPlaceholder')} />}
          />
        </Form.Item>
        <Button type="primary" htmlType="submit" loading={isSubmitting}>
          {t('form.check')}
        </Button>
      </form>
      {submittedName && (
        <Typography.Paragraph className="mt-4">
          {t('form.success', { name: submittedName })}
        </Typography.Paragraph>
      )}
      <div className="mt-4">
        <Link to={getDashboardPath(user?.role ?? 'user')}>{t('form.back')}</Link>
      </div>
    </Card>
  )
}
