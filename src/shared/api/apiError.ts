import axios from 'axios'
import i18n from '../../i18n'
import type { ApiError } from './client'

const errorKeys: Record<string, string> = {
  AUTH_INVALID_CREDENTIALS: 'error.invalidCredentials',
  AUTH_REQUIRED: 'error.authRequired',
  FORBIDDEN: 'error.forbidden',
  EMAIL_CONFLICT: 'error.emailConflict',
  USERNAME_CONFLICT: 'error.usernameConflict',
  USER_NOT_FOUND: 'error.userNotFound',
  VALIDATION_ERROR: 'error.validation',
  TOKEN_INVALID: 'error.tokenInvalid',
}

export function getApiErrorMessage(error: unknown) {
  if (!axios.isAxiosError<ApiError>(error)) return i18n.t('error.generic')
  if (!error.response) return i18n.t('error.network')

  const { code, message } = error.response.data || {}
  if (code && errorKeys[code]) return i18n.t(errorKeys[code])
  if (Array.isArray(message)) return message.join('. ')
  if (typeof message === 'string' && message) return message
  return i18n.t('error.requestFailed', { status: error.response.status })
}
