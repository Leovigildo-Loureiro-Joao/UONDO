import { CARGO_ZOD, EMAIL_ZOD, NOME_ZOD, PAPEL_ZOD, TELEFONE_ZOD } from "@/schemas";
import z from "zod";

export const registerUserSchema=z.object(
   {
        nome:NOME_ZOD,
        email:EMAIL_ZOD,
        papel:PAPEL_ZOD,
        cargo:CARGO_ZOD,
        telefone:TELEFONE_ZOD,
        ativo: z.string().min(1, 'Selecione o estado actual do profissional'),
   }
)