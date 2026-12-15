

import { isPhoneValid } from "@/utils/phone"
import z from "zod"
import { EMAIL_REGEX } from "./auth.schema"
import { CARGO_ZOD, EMAIL_ZOD, NOME_ZOD, PASSWORD_ZOD, TELEFONE_ZOD } from "@/schemas"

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
  nome: NOME_ZOD,
  cargo: CARGO_ZOD
})


export const registerUondoStep2Schema = z.object({
  email: EMAIL_ZOD,
  telefone: TELEFONE_ZOD,
})


export const registerUondoStep3Schema = z
  .object({
    senha: PASSWORD_ZOD,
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
