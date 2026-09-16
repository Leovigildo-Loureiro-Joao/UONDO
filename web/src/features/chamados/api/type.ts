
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
    orcamento: number
    descricaoProblema:string
    categoriaProblema:string
    dataAgendada:Date
    tecnicoResponsavel:string
}
