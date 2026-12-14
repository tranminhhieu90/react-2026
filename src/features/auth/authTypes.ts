export type User = {
  id: number
  email: string
  userName: string
  role: 'admin' | 'user'
  createdAt: string
  updatedAt?: string
}

export type AuthData = {
  accessToken: string
  expiresInSeconds: number
  user: User
}
