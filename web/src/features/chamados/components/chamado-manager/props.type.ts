import type { UseFormReturn } from "react-hook-form"
import type { ChamadoAll, FiltrosChamado } from "../../api/type"
import type { TableColumnContent } from "../../content"
import type { ModalCreateChamadoFormData, ModalTriarChamadoFormData } from "../../schemas"

export interface TableProps{
    chamados:ChamadoAll[]
    filtros:FiltrosChamado
    content:TableColumnContent|undefined
    form:UseFormReturn<ModalCreateChamadoFormData>|UseFormReturn<ModalTriarChamadoFormData>
    type:"operador"|"administrador"|"tecnico"|"cliente"|undefined|string
    functions:{
        handleSaveChamado:()=> any,
        handleDeleteChamado:()=> any,
        handleEditChamado:(form: HTMLFormElement) => void,
        handleTriarChamado: (form: HTMLFormElement, id: string) => Promise<any | undefined>
    }
}

export interface BarraBuscaFilterProps{
    chamados:ChamadoAll[]
    filtros:FiltrosChamado
    setFiltros:any
}

export interface FiltroAdvancedProps extends BarraBuscaFilterProps{
    filtrosAbertos:boolean
}


