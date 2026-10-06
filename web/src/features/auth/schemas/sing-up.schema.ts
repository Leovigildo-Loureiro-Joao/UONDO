

import z from "zod"
import { EMAIL_ZOD,NOME_EMPREZA_ZOD,NOME_ZOD,PASSWORD_ZOD,TELEFONE_ZOD } from "@/schemas"

export const registerStep1Schema = z.object({
  nome: NOME_ZOD,
  empresa: NOME_EMPREZA_ZOD,
  tipoCliente: z
    .string()
    .trim()
    .min(1, 'Informe um tipo de cliente')
  
})


export const registerStep2Schema = z.object({
  email: EMAIL_ZOD,
  telefone: TELEFONE_ZOD,
  localizacao: z
      .string()
      .trim()
      .min(1, 'Informe o local de trabalho Ex.: Luanda, Morro Bento, Quinta Marinete')
      .min(8, 'Informe o local de trabalho Ex.: Luanda, Morro Bento, Kikagil')
      .max(254, 'Dado da localização muito longa')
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
