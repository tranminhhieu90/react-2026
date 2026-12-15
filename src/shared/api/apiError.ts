import axios from 'axios'
import type { ApiError } from './client'

const errorMessages: Record<string, string> = {
  AUTH_INVALID_CREDENTIALS: 'Email hoặc mật khẩu không đúng.',
  AUTH_REQUIRED: 'Vui lòng đăng nhập để tiếp tục.',
  FORBIDDEN: 'Bạn không có quyền thực hiện thao tác này.',
  EMAIL_CONFLICT: 'Email đã được sử dụng.',
  USERNAME_CONFLICT: 'Tên người dùng đã được sử dụng.',
  USER_NOT_FOUND: 'Không tìm thấy người dùng.',
  VALIDATION_ERROR: 'Dữ liệu không hợp lệ. Vui lòng kiểm tra lại.',
  TOKEN_INVALID: 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.',
}

export function getApiErrorMessage(error: unknown) {
  if (!axios.isAxiosError<ApiError>(error)) {
    return 'Đã xảy ra lỗi. Vui lòng thử lại.'
  }
  if (!error.response) return 'Không thể kết nối máy chủ. Vui lòng thử lại.'

  const { code, message } = error.response.data || {}
  if (code && errorMessages[code]) return errorMessages[code]
  if (Array.isArray(message)) return message.join('. ')
  if (typeof message === 'string' && message) return message
  return `Yêu cầu thất bại (${error.response.status}).`
}
