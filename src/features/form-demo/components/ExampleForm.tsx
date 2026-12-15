import { zodResolver } from '@hookform/resolvers/zod'
import { Button, Card, Form, Input, Typography } from 'antd'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { z } from 'zod'
import { getDashboardPath } from '../../auth/authRoutes'
import { useAuthStore } from '../../auth/authStore'

const exampleFormSchema = z.object({
  name: z.string().min(2, 'Tên cần ít nhất 2 ký tự'),
  email: z.email('Email không hợp lệ'),
})

type ExampleFormValues = z.infer<typeof exampleFormSchema>

export default function ExampleForm() {
  const [submittedName, setSubmittedName] = useState('')
  const user = useAuthStore((state) => state.user)
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ExampleFormValues>({
    resolver: zodResolver(exampleFormSchema),
    defaultValues: { name: '', email: '' },
  })

  const onSubmit = (values: ExampleFormValues) => {
    setSubmittedName(values.name)
  }

  return (
    <Card>
      <Typography.Title level={2}>Form mẫu</Typography.Title>
      <Typography.Paragraph>
        React Hook Form quản lý giá trị, Zod kiểm tra dữ liệu và Ant Design hiển
        thị các trường nhập.
      </Typography.Paragraph>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <Form.Item
          label="Họ tên"
          layout="vertical"
          validateStatus={errors.name ? 'error' : undefined}
          help={errors.name?.message}
        >
          <Controller
            name="name"
            control={control}
            render={({ field }) => <Input {...field} placeholder="Nguyễn Văn A" />}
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
            render={({ field }) => <Input {...field} placeholder="ban@example.com" />}
          />
        </Form.Item>
        <Button type="primary" htmlType="submit" loading={isSubmitting}>
          Kiểm tra form
        </Button>
      </form>
      {submittedName && (
        <Typography.Paragraph className="mt-4">
          Dữ liệu hợp lệ cho {submittedName}. Form mẫu không gửi API.
        </Typography.Paragraph>
      )}
      <div className="mt-4">
        <Link to={getDashboardPath(user?.role ?? 'user')}>Về dashboard</Link>
      </div>
    </Card>
  )
}
