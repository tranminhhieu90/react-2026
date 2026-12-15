import { z } from 'zod'

export type Translate = (key: string) => string

export function createUserFields(t: Translate) {
  const email = z.string().trim().toLowerCase().pipe(z.email(t('validation.email')))
  const userName = z.string().trim().min(2, t('validation.nameMin')).max(100, t('validation.nameMax'))
  const password = z.string()
    .min(8, t('validation.passwordMin'))
    .max(72, t('validation.passwordMax'))
    .regex(/[A-Z]/, t('validation.passwordUpper'))
    .regex(/[a-z]/, t('validation.passwordLower'))
    .regex(/[0-9]/, t('validation.passwordDigit'))
    .regex(/[^A-Za-z0-9]/, t('validation.passwordSpecial'))
  return { email, userName, password }
}
