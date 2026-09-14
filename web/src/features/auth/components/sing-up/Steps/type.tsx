import type { ClienteCreateAccount } from "../../../api/types"

export interface Step{
    chooseField: Function
    setFormData: React.Dispatch<React.SetStateAction<ClienteCreateAccount>>
    chooseValue: (field: string) => string
    attemptedFields?: Set<string>
    getFieldError?: (field: string) => string | undefined
}