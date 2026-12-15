export type UsersQuery = { page: number; limit: number; name: string }
export type CreateUserInput = { userName: string; email: string; password: string }
export type UpdateUserInput = { userName: string; email: string }
