import z from "zod";
import { EMAIL_REGEX } from "./auth.schema";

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
