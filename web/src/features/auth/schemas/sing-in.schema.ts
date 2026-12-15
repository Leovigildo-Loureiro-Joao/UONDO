import z from "zod";
import { EMAIL_REGEX } from "./auth.schema";
import { EMAIL_ZOD, USE_PASSWORD_ZOD } from "@/schemas";

export const signInSchema = z.object({
  email:EMAIL_ZOD,
  password: USE_PASSWORD_ZOD,
})
