export type User = {
  id: number
  email: string
  userName: string
  role: 'admin' | 'user'
  createdAt: string
  updatedAt?: string
}

