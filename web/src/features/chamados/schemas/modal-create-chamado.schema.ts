import { EMAIL_ZOD } from "@/schemas";
import z from "zod";

export const registerChamadoSchema=z.object(
   {
        email:EMAIL_ZOD
   }
)