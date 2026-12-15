export interface AbrirChamadoType{
    nome: string;
    empresa: string;
    email: string;
    telefone: string;
    localizacao: string;
    preferenciaAtendimento: string;
    categoriaProblema: string;
    descricaoProblema: string;
    urgenciaRelatada: string;
}

export interface ResponseAbrirChamado{
    id: string;
    acessToken: string;
    codigo: string;
}

export type ChamadoResumo = { id: string; codigo: string; descricaoProblema: string; createdAt: string; estado: { nome: string; codigo: string }; categoriaProblema: { nome: string } }

export type ChamadoAll = {
    id: string;
    email: string;
    telefone: string;
    urgenciaRelatada:string
    observacoesInternas:string
    localizacao:string
    preferenciaAtendimeto:string
    dataEnvio:Date
    dataConclusao:Date
    triadoPor:string
    abertoPor:string
    codigo: string;
    empresa: string;
    nome: string;
    estado: string;
    prioridade: string;
    tipoServico: string;
    tipoCliente: string;
    orcamento: number
    descricaoProblema:string
    categoriaProblema:string
    dataAgendada:Date | string
    tecnicoResponsavel:string
    anexos:{
        caminho:string
        mimeType:string
        file:string
    }[]
}
export interface Chamado {
  id: string
  codigo: string
  cliente: string
  clienteId: string
  servico: string
  servicoId: string
  categoria: string
  categoriaId: string
  status: string
  statusId: string
  prioridade: string
  prioridadeId: string
  responsavel: string
  responsavelId: string
  descricao: string
  dataCriacao: string
  dataAtualizacao: string
  dataConclusao?: string
  valor: number
  anexos: string[]
  historico: HistoricoEvento[]
  tempoAtendimento?: number
  satisfacao?: number
  tags: string[]
}

export interface HistoricoEvento {
  id: string
  data: string
  autor: string
  evento: string
  descricao: string
  dadosAnteriores?: any
  dadosNovos?: any
}

export interface FiltrosChamado {
  status: string[]
  prioridade: string[]
  servico: string[]
  categoria: string[]
  responsavel: string[]
  dataInicio?: string
  dataFim?: string
  busca: string
}

export interface TriarChamado{
    observacoesInternas:string
    tecnicoResponsavel:string
    prioridade: string;
    tipoServico: string;
    dataAgendamentoDiagnostico: Date
    categoriaProblema:string
}