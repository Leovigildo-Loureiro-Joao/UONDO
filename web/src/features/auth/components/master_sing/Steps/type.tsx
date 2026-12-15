import type { UseFormReturn } from "react-hook-form"
import type { RegisterUondoFormData } from "@/features/auth/schemas/auth.schema"

export interface Step {
  form: UseFormReturn<RegisterUondoFormData>
}
