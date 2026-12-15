import { z } from 'zod'
import { createUserFields } from '../../shared/validation/userFields'
import type { Translate } from '../../shared/validation/userFields'

export function getLoginSchema(t: Translate) {
  const { email } = createUserFields(t)
  return z.object({ email, password: z.string().min(1, t('validation.passwordRequired')) })
}

export function getRegisterSchema(t: Translate) {
  const { userName, email, password } = createUserFields(t)
  return z.object({
    userName, email, password,
    confirmPassword: z.string().min(1, t('validation.confirmRequired')),
  }).refine((values) => values.password === values.confirmPassword, {
    path: ['confirmPassword'],
    message: t('validation.passwordMismatch'),
  })
}

export type LoginValues = z.input<ReturnType<typeof getLoginSchema>>
export type RegisterValues = z.input<ReturnType<typeof getRegisterSchema>>
