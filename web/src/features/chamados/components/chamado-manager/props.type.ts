import type { UseFormReturn } from "react-hook-form"
import type { ChamadoAll, FiltrosChamado } from "../../api/type"
import type { TableColumnContent } from "../../content"

/** Dados para update otimista da linha após triagem (antes do refetch). */
export interface TriagemAtualizacao {
    id: string
    tipoServico?: string
    categoriaProblema?: string
    prioridade?: string
    tecnicoResponsavel?: string
    estado?: string
}
export interface TableProps{    
    chamados:ChamadoAll[]
    filtros:FiltrosChamado
    total:number
    page:number
    content:TableColumnContent|undefined
    form:UseFormReturn<any>|undefined
    type:"operador"|"administrador"|"tecnico"|"cliente"|undefined|string
    /** Mapa id -> nome do técnico (só para exibir nome em vez do id). */
    mapaTecnicos?: Record<string, string>
    functions:{
        handleSaveChamado:(form: HTMLFormElement, id?: string)=> any,
        handleAtender:(id:string)=> any,
        handleDeleteChamado:(id:string)=> any,
        handleEditChamado:(form: HTMLFormElement, id?: string) => any,
        handleTriarChamado: (form: HTMLFormElement, id: string) => Promise<any | undefined>
    }
    /** Chamado após triagem gravada: recebe a atualização otimista e recarrega */
    onChanged?: (atualizacao?: TriagemAtualizacao) => void

    onNextPage:()=> void
    onLastPage:()=> void
}


export interface BarraBuscaFilterProps{
    chamados:ChamadoAll[]
    filtros:FiltrosChamado
    setFiltros:any
    /** Mapa id -> nome do técnico (só para exibir nome no filtro). */
    mapaTecnicos?: Record<string, string>
}

export interface FiltroAdvancedProps extends BarraBuscaFilterProps{
    filtrosAbertos:boolean
}


