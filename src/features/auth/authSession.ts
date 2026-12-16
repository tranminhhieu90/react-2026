import i18n from '../../i18n'
import { authHttp } from '../../shared/api/http-client'
import type { ApiResponse } from '../../shared/api/types'
import { queryClient } from '../../shared/queryClient'
import { useAuthStore } from './authStore'
import type { AuthData } from './authTypes'

let refreshPromise: Promise<string> | null = null
let sessionVersion = 0

export function clearAuthSession() {
  sessionVersion += 1
  useAuthStore.getState().clearSession()
  queryClient.clear()
}

export function setAuthSession(data: AuthData) {
  sessionVersion += 1
  useAuthStore.getState().setSession(data.accessToken, data.user)
}

export function refreshAuthSession(): Promise<string> {
  if (!refreshPromise) {
    const currentVersion = sessionVersion
    refreshPromise = authHttp
      .post<ApiResponse<AuthData>>('/auth/refresh')
      .then(({ data }) => {
        if (currentVersion !== sessionVersion) {
          throw new Error(i18n.t('auth.sessionChanged'))
        }
        useAuthStore.getState().setSession(data.data.accessToken, data.data.user)
        return data.data.accessToken
      })
      .catch((error: unknown) => {
        if (currentVersion === sessionVersion) clearAuthSession()
        throw error
      })
      .finally(() => {
        refreshPromise = null
      })
  }
  return refreshPromise
}
