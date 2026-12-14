import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { refreshAuthSession } from './authSession'
import { useAuthStore } from './authStore'

export function AuthProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (useAuthStore.getState().status === 'loading') {
      void refreshAuthSession().catch(() => undefined)
    }
  }, [])

  return children
}
