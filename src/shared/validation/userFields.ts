import { z } from 'zod'

export const email = z.string().trim().toLowerCase().pipe(z.email('Email không hợp lệ'))
export const userName = z.string().trim().min(2, 'Tên cần ít nhất 2 ký tự').max(100, 'Tên tối đa 100 ký tự')
export const password = z.string()
  .min(8, 'Mật khẩu cần ít nhất 8 ký tự')
  .max(72, 'Mật khẩu tối đa 72 ký tự')
  .regex(/[A-Z]/, 'Cần ít nhất một chữ hoa')
  .regex(/[a-z]/, 'Cần ít nhất một chữ thường')
  .regex(/[0-9]/, 'Cần ít nhất một chữ số')
  .regex(/[^A-Za-z0-9]/, 'Cần ít nhất một ký tự đặc biệt')
