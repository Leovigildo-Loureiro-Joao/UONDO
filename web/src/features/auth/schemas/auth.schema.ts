import { z } from 'zod'
import { isPhoneValid } from '../../../utils/phone'

// ============ Helpers ============
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[A-Za-z]{2,}$/

// ============ Sign In ============
export const signInSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'E-mail obrigatório')
    .max(254, 'E-mail muito longo')
    .regex(EMAIL_REGEX, 'E-mail inválido — ex: nome@empresa.com'),
  password: z
    .string()
    .min(1, 'Informe a sua senha')
    .min(8, 'Senha muito curta — mínimo 8 caracteres'),
})

export type SignInFormData = z.infer<typeof signInSchema>

// ============ Sign Up (Register) ============
// Passo 1: dados básicos
export const registerStep1Schema = z.object({
  nome: z
    .string()
    .trim()
    .min(1, 'Informe seu nome completo')
    .min(4, 'Informe nome e sobrenome')
    .max(80, 'Nome muito longo'),
  empresa: z
    .string()
    .trim()
    .min(1, 'Informe o nome da empresa')
    .min(2, 'Nome da empresa muito curto')
    .max(80, 'Nome da empresa muito longo'),
})

// Passo 2: contactos
export const registerStep2Schema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'E-mail obrigatório')
    .max(254, 'E-mail muito longo')
    .regex(EMAIL_REGEX, 'E-mail inválido — ex: nome@empresa.com'),
  telefone: z
    .string()
    .trim()
    .min(1, 'Telefone obrigatório — ex: +244 923 000 000')
    .refine(isPhoneValid, {
      message: 'Telefone inválido — use 9xx xxx xxx ou 2xx xxx xxx',
    }),
})

// Passo 3: senha
export const registerStep3Schema = z
  .object({
    senha: z
      .string()
      .min(1, 'Informe a sua senha')
      .min(8, 'Senha muito curta — mínimo 8 caracteres')
      .max(64, 'Senha muito longa'),
    comfSenha: z.string().min(1, 'Confirme a sua senha'),
  })
  .refine((data) => data.senha === data.comfSenha, {
    message: 'As senhas não coincidem',
    path: ['comfSenha'],
  })

// Schema completo (união dos 3 passos) — útil para submit final
export const registerSchema = registerStep1Schema
  .merge(registerStep2Schema)
  .merge(registerStep3Schema)

export type RegisterStep1Data = z.infer<typeof registerStep1Schema>
export type RegisterStep2Data = z.infer<typeof registerStep2Schema>
export type RegisterStep3Data = z.infer<typeof registerStep3Schema>
export type RegisterFormData = z.infer<typeof registerSchema>
