import { z } from 'zod'
import type { signInSchema } from './sing-in.schema'
import type { registerStep1Schema, registerStep2Schema, registerStep3Schema, registerSchema } from './sing-up.schema'
import type { registerUondoSchema, registerUondoStep0Schema, registerUondoStep1Schema, registerUondoStep2Schema, registerUondoStep3Schema } from './master.schema'

export const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[A-Za-z]{2,}$/

export type SignInFormData = z.infer<typeof signInSchema>


export type RegisterStep1Data = z.infer<typeof registerStep1Schema>
export type RegisterStep2Data = z.infer<typeof registerStep2Schema>
export type RegisterStep3Data = z.infer<typeof registerStep3Schema>
export type RegisterFormData = z.infer<typeof registerSchema>

export type RegisterUondoStep0Data = z.infer<typeof registerUondoStep0Schema>
export type RegisterUondoStep1Data = z.infer<typeof registerUondoStep1Schema>
export type RegisterUondoStep2Data = z.infer<typeof registerUondoStep2Schema>
export type RegisterUondoStep3Data = z.infer<typeof registerUondoStep3Schema>
export type RegisterUondoFormData = z.infer<typeof registerUondoSchema>
