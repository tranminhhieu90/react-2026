import { api } from '../../lib/api'
import type { ApiResponse } from '../../lib/api'
import type { User } from '../auth/authTypes'

export type UsersQuery = { page: number; limit: number; name: string }
export type CreateUserInput = { userName: string; email: string; password: string }
export type UpdateUserInput = { userName: string; email: string }

export const usersApi = {
  list: async (query: UsersQuery) =>
    (await api.get<ApiResponse<User[]>>('/users', { params: query })).data,
  create: async (input: CreateUserInput) =>
    (await api.post<ApiResponse<User>>('/users', input)).data.data,
  update: async (id: number, input: UpdateUserInput) =>
    (await api.patch<ApiResponse<User>>(`/users/${id}`, input)).data.data,
  remove: async (id: number) => api.delete(`/users/${id}`),
}
