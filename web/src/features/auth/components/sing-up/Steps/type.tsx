import type { ClienteCreateAccount } from "../../../api/types"

export interface Step{
    chooseField:Function
    setFormData:React.Dispatch<React.SetStateAction<ClienteCreateAccount>>
    chooseValue:Function
}