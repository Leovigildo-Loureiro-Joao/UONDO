

import { isPhoneValid } from "@/utils/phone"
import z from "zod"
import { EMAIL_REGEX } from "./auth.schema"

export const registerUondoStep0Schema = z.object({
  key: z
    .string()
    .trim()
    .min(1, 'Informe a chave secreta')
    .min(4, 'Aviso que a chave é somente de uso unico')
    .max(80, 'Chave muito longa'),
  papel:z
    .string()
    .min(1, 'Informe o seu papel')
    .refine((data)=> data=="administrador", {
      message: 'Somente para Administradores ',
      path:['papel']
    }),
})


export const registerUondoStep1Schema = z.object({
  nome: z
    .string()
    .trim()
    .min(1, 'Informe seu nome completo')
    .min(4, 'Informe nome e sobrenome')
    .max(80, 'Nome muito longo'),
  cargo: z
    .string()
    .trim()
    .min(1, 'Informe o cargo a desempenhar')
    .min(2, 'Nome do cargo muito curto')
    .max(80, 'Nome da cargo muito longo'),
})


export const registerUondoStep2Schema = z.object({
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


export const registerUondoStep3Schema = z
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


export const registerUondoSchema = registerUondoStep0Schema
  .merge(registerUondoStep1Schema)
  .merge(registerUondoStep2Schema)
  .merge(registerUondoStep3Schema)
