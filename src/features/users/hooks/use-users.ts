import { useQuery } from '@tanstack/react-query'
import { usersApi } from '../api/users.api'
import type { UsersQuery } from '../usersTypes'

export const usersKeys = {
  all: ['users'] as const,
  list: (query: UsersQuery) => ['users', query] as const,
}

export function useUsers(query: UsersQuery) {
  return useQuery({
    queryKey: usersKeys.list(query),
    queryFn: () => usersApi.getList(query),
    retry: false,
  })
}
