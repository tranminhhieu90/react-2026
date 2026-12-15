import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import type { User } from '../../shared/types/user'

type AuthState = {
  accessToken: string | null
  user: User | null
  status: 'loading' | 'authenticated' | 'anonymous'
  setSession: (accessToken: string, user: User) => void
  clearSession: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      user: null,
      status: 'loading',
      setSession: (accessToken, user) =>
        set({ accessToken, user, status: 'authenticated' }),
      clearSession: () => set({ accessToken: null, user: null, status: 'anonymous' }),
    }),
    {
      name: 'auth-session',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ accessToken: state.accessToken }),
    },
  ),
)
