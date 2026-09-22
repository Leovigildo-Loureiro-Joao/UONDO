

import z from "zod"
import { EMAIL_ZOD,NOME_EMPREZA_ZOD,NOME_ZOD,PASSWORD_ZOD,TELEFONE_ZOD } from "@/schemas"

export const registerStep1Schema = z.object({
  nome: NOME_ZOD,
  empresa: NOME_EMPREZA_ZOD
})


export const registerStep2Schema = z.object({
  email: EMAIL_ZOD,
  telefone: TELEFONE_ZOD
})


export const registerStep3Schema = z
  .object({
    senha: PASSWORD_ZOD,
    comfSenha: z.string().min(1, 'Confirme a sua senha'),
  })
  .refine((data) => data.senha === data.comfSenha, {
    message: 'As senhas não coincidem',
    path: ['comfSenha'],
  })


export const registerSchema = registerStep1Schema
  .merge(registerStep2Schema)
  .merge(registerStep3Schema)
