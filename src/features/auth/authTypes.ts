import type { User } from '../../shared/types/user'

export type AuthData = {
  accessToken: string
  expiresInSeconds: number
  user: User
}
