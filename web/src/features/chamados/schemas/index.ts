import z from "zod";
import type { registerChamadoSchema } from "./modal-create-chamado.schema";
import type { triarChamadoSchema } from "./modal-triar-chamado.schema";

export type ModalCreateChamadoFormData= z.infer<typeof registerChamadoSchema>
export type ModalTriarChamadoFormData= z.infer<typeof triarChamadoSchema>

