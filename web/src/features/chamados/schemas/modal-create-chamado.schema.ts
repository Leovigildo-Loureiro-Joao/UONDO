import { CARGO_ZOD, EMAIL_ZOD, NOME_ZOD, PAPEL_ZOD, TELEFONE_ZOD } from "@/schemas";
import z from "zod";

export const registerChamadoSchema=z.object(
   {
        email:EMAIL_ZOD
   }
)