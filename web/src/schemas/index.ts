import { EMAIL_REGEX } from "@/features/auth/schemas/auth.schema";
import { isPhoneValid } from "@/utils/phone";
import z from "zod";

export const EMAIL_ZOD =  z
    .string()
    .trim()
    .min(1, 'E-mail obrigatório')
    .max(254, 'E-mail muito longo')
    .regex(EMAIL_REGEX, 'E-mail inválido — ex: nome@empresa.com')


export const USE_PASSWORD_ZOD = z
    .string()
    .min(1, 'Informe a sua senha')
    .min(6, 'Senha muito curta — mínimo 8 caracteres')


export const TELEFONE_ZOD =z
    .string()
    .trim()
    .min(1, 'Telefone obrigatório — ex: +244 923 000 000')
    .refine(isPhoneValid, {
        message: 'Telefone inválido — use 9xx xxx xxx ou 2xx xxx xxx',
    })

export const NOME_ZOD=z
    .string()
    .trim()
    .min(1, 'Informe seu nome completo')
    .min(4, 'Informe nome e sobrenome')
    .max(80, 'Nome muito longo')

export const NOME_EMPREZA_ZOD=z
    .string()
    .trim()
    .min(1, 'Informe o nome da empresa')
    .min(2, 'Nome da empresa muito curto')
    .max(80, 'Nome da empresa muito longo')

export const PASSWORD_ZOD=z
          .string()
          .min(1, 'Informe a sua senha')
          .min(8, 'Senha muito curta — mínimo 8 caracteres')
          .max(64, 'Senha muito longa')

 export const CARGO_ZOD=z
              .string()
              .trim()
              .min(1, 'Informe o cargo a desempenhar')
              .min(2, 'Nome do cargo muito curto')
              .max(80, 'Nome da cargo muito longo')

 export const PAPEL_ZOD=z
              .string()
              .trim()
              .min(1, 'Selecione um papel valido')