import type { User } from '../../shared/types/user'

export function getDashboardPath(role: User['role']) {
  return role === 'admin' ? '/admin' : '/dashboard'
}

export function getPostLoginPath(role: User['role'], from?: string) {
  if (from === '/form-demo' || from?.startsWith('/form-demo?')) {
    return from
  }

  if (role === 'admin' && (from === '/admin' || from?.startsWith('/admin/'))) {
    return from
  }

  if (role === 'user' && (from === '/dashboard' || from?.startsWith('/dashboard?'))) {
    return from
  }

  return getDashboardPath(role)
}
