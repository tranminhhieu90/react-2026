import axios from 'axios'
import type { InternalAxiosRequestConfig } from 'axios'
import { api } from '../../shared/api/client'
import { useAuthStore } from './authStore'
import { refreshAuthSession } from './authSession'

type RetriableRequest = InternalAxiosRequestConfig & { authRetried?: boolean }

export function setupAuthInterceptors() {
  api.interceptors.request.use((config) => {
    const token = useAuthStore.getState().accessToken
    if (token) config.headers.set('Authorization', `Bearer ${token}`)
    return config
  })

  api.interceptors.response.use(undefined, async (error: unknown) => {
    if (!axios.isAxiosError(error)) return Promise.reject(error)

    const request = error.config as RetriableRequest | undefined
    if (
      !request ||
      request.authRetried ||
      error.response?.status !== 401 ||
      !request.headers?.get('Authorization')
    ) {
      return Promise.reject(error)
    }

    request.authRetried = true
    try {
      const token = await refreshAuthSession()
      request.headers.set('Authorization', `Bearer ${token}`)
      return api(request)
    } catch {
      return Promise.reject(error)
    }
  })
}
