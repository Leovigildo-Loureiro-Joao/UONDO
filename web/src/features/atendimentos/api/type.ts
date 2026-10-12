export type AtendimentoAll = {
    id: string
    chamadoId: string
    /** Código do chamado (ex.: UONDO-CH-0001/2026) */
    chamado: string
    diagnostico: string
    observacoesTecnicas?: string | null
    dataInicio?: string | null
    dataFim?: string | null
    tecnicoResponsavel: string
    modalidadeExecucao?: string | null
    orcamento?: number | null
    ordemServico?: string | null
}

export interface FiltrosAtendimento {
  busca: string
}
