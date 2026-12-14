import { z } from 'zod'

const email = z.string().trim().toLowerCase().pipe(z.email('Email không hợp lệ'))
const userName = z.string().trim().min(2, 'Tên cần ít nhất 2 ký tự').max(100, 'Tên tối đa 100 ký tự')
const password = z.string()
  .min(8, 'Mật khẩu cần ít nhất 8 ký tự')
  .max(72, 'Mật khẩu tối đa 72 ký tự')
  .regex(/[A-Z]/, 'Cần ít nhất một chữ hoa')
  .regex(/[a-z]/, 'Cần ít nhất một chữ thường')
  .regex(/[0-9]/, 'Cần ít nhất một chữ số')
  .regex(/[^A-Za-z0-9]/, 'Cần ít nhất một ký tự đặc biệt')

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

export const createUserSchema = z.object({ userName, email, password })
export const updateUserSchema = z.object({ userName, email })
export const updateUserFormSchema = updateUserSchema.extend({ password: z.string() })

export type LoginValues = z.input<typeof loginSchema>
export type RegisterValues = z.input<typeof registerSchema>
export type CreateUserValues = z.input<typeof createUserSchema>
export type UpdateUserValues = z.input<typeof updateUserSchema>
