import z from "zod";
import type { registerUserSchema } from "./modal-create-user.schema";

export type ModalCreateUserFormData= z.infer<typeof registerUserSchema>