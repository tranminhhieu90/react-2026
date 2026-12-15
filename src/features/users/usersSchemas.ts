import { z } from 'zod'
import { email, userName, password } from '../../shared/validation/userFields'

export const createUserSchema = z.object({ userName, email, password })
export const updateUserSchema = z.object({ userName, email })
export const updateUserFormSchema = updateUserSchema.extend({ password: z.string() })

export type CreateUserValues = z.input<typeof createUserSchema>
export type UpdateUserValues = z.input<typeof updateUserSchema>
