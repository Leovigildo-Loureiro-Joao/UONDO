import type { Type } from "@/services/catalogos/type"
import type { ChamadoAll } from "../../api/type"

export interface TableProps{
    chamados:ChamadoAll[]
    filtros:any
    statuses:Type[]
    prioridades:Type[]
}

export interface BarraBuscaFilterProps{
    chamados:ChamadoAll[]
    filtros:any
    setFiltros:any
}

export interface FiltroAdvancedProps extends BarraBuscaFilterProps{
    filtrosAbertos:boolean
}
