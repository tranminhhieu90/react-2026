import { z } from 'zod'
import { createUserFields } from '../../shared/validation/userFields'
import type { Translate } from '../../shared/validation/userFields'

export function getCreateUserSchema(t: Translate) {
  const { userName, email, password } = createUserFields(t)
  return z.object({ userName, email, password })
}

export function getUpdateUserFormSchema(t: Translate) {
  const { userName, email } = createUserFields(t)
  return z.object({ userName, email, password: z.string() })
}

export type CreateUserValues = z.input<ReturnType<typeof getCreateUserSchema>>
export type UpdateUserValues = z.input<ReturnType<typeof getUpdateUserFormSchema>>
