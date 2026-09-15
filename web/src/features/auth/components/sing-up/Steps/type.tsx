import type { UseFormReturn } from "react-hook-form"
import type { RegisterFormData } from "@/features/auth/schemas/auth.schema"

export interface Step {
  form: UseFormReturn<RegisterFormData>
}
