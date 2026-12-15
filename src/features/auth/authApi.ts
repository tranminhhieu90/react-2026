import { api, authHttp } from '../../shared/api/client'
import type { ApiResponse } from '../../shared/api/client'
import type { AuthData } from './authTypes'
import type { User } from '../../shared/types/user'

export type RegisterInput = {
  userName: string
  email: string
  password: string
}

export type LoginInput = {
  email: string
  password: string
}

export const authApi = {
  register: async (input: RegisterInput) =>
    (await authHttp.post<ApiResponse<User>>('/auth/register', input)).data.data,
  login: async (input: LoginInput) =>
    (await authHttp.post<ApiResponse<AuthData>>('/auth/login', input)).data.data,
  logout: async () => authHttp.post('/auth/logout'),
  me: async () => (await api.get<ApiResponse<User>>('/auth/me')).data.data,
}
