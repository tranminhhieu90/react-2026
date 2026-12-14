import { create } from 'zustand'
import type { User } from './authTypes'

type AuthState = {
  accessToken: string | null
  user: User | null
  status: 'loading' | 'authenticated' | 'anonymous'
  setSession: (accessToken: string, user: User) => void
  clearSession: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  accessToken: null,
  user: null,
  status: 'loading',
  setSession: (accessToken, user) =>
    set({ accessToken, user, status: 'authenticated' }),
  clearSession: () => set({ accessToken: null, user: null, status: 'anonymous' }),
}))
