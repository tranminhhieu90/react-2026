import { z } from 'zod'
import { email, userName, password } from '../../shared/validation/userFields'

export const loginSchema = z.object({
  email,
  password: z.string().min(1, 'Vui lòng nhập mật khẩu'),
})

export const registerSchema = z.object({
  userName,
  email,
  password,
  confirmPassword: z.string().min(1, 'Vui lòng xác nhận mật khẩu'),
}).refine((values) => values.password === values.confirmPassword, {
  path: ['confirmPassword'],
  message: 'Mật khẩu xác nhận không khớp',
})

export type LoginValues = z.input<typeof loginSchema>
export type RegisterValues = z.input<typeof registerSchema>
