

import { isPhoneValid } from "@/utils/phone"
import z from "zod"
import { EMAIL_REGEX } from "./auth.schema"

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


export const registerSchema = registerStep1Schema
  .merge(registerStep2Schema)
  .merge(registerStep3Schema)
