import { CARGO_ZOD, EMAIL_ZOD, NOME_ZOD, PAPEL_ZOD, TELEFONE_ZOD } from "@/schemas";
import z from "zod";

export const triarChamadoSchema=z.object(
   {
        servico:z
            .string()
            .min(1, 'Define o tipo de serviço do chamado'),
        prioridade:z
            .string()
            .min(1, 'Define a prioridade do chamado'),
        categoria:z
            .string()
            .min(1, 'Define a categoria do chamado'),
        data:z
            .date()
            .min(new Date(),"Define uma data realista"),
        observacoes:z
            .string()
            .min(1, 'Informe uma observação seguindo as normas da empresa'),
   }
)
