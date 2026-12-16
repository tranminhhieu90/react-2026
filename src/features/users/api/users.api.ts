import { BaseApi } from '../../../shared/api/base-api'
import type { User } from '../../../shared/types/user'
import type { UsersQuery, CreateUserInput, UpdateUserInput } from '../usersTypes'

class UsersApi extends BaseApi<User, CreateUserInput, UpdateUserInput, UsersQuery> {
  constructor() {
    super('/users')
  }
}

export const usersApi = new UsersApi()
