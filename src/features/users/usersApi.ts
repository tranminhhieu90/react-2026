import { api } from '../../shared/api/client'
import type { ApiResponse } from '../../shared/api/client'
import type { User } from '../../shared/types/user'
import type { UsersQuery, CreateUserInput, UpdateUserInput } from './usersTypes'

export const usersApi = {
  list: async (query: UsersQuery) =>
    (await api.get<ApiResponse<User[]>>('/users', { params: query })).data,
  create: async (input: CreateUserInput) =>
    (await api.post<ApiResponse<User>>('/users', input)).data.data,
  update: async (id: number, input: UpdateUserInput) =>
    (await api.patch<ApiResponse<User>>(`/users/${id}`, input)).data.data,
  remove: async (id: number) => api.delete(`/users/${id}`),
}
