import type { Prisma } from 'generated/prisma/client';

// Payload para findByIdRelationAll -> inclui todas as relações (repository.ts:50)
export type ChamadoRelationAll = Prisma.ChamadoGetPayload<{
  include: {
    cliente: true;
    tipoServico: true;
    categoriaProblema: true;
    prioridade: true;
    estado: true;
    preferenciaAtendimento: true;
    tecnicoResponsavel: true;
    atendimento: true;
    orcamento: true;
    abertoPorPerfil: true;
    triadoPorPerfil: true;
    ordemServico: true;
    anexos:true;
    historico:true;
    relatorio:true;

  };
}>;

// Payload para findByProvisory -> include do repository.ts:81
export type ChamadoProvisory = Prisma.ChamadoGetPayload<{
  include: {
    cliente: true;
    preferenciaAtendimento: true;
    prioridade: true;
    tipoServico: true;
    estado: true;
    categoriaProblema: true;
  };
}>;

// Payload para findAll -> include do repository.ts:104
export type ChamadoFindAll = Prisma.ChamadoGetPayload<{
  include: {
    cliente: true;
    tipoServico: true;
    categoriaProblema: true;
    prioridade: true;
    orcamento: true;
    triadoPorPerfil:true
    estado: true;
    preferenciaAtendimento: true;
    tecnicoResponsavel: true;
  };
}>;



// Retorno de create com select id/codigo (repository.ts:166)
export type ChamadoCreateResult = Prisma.ChamadoGetPayload<{
  select: {
    id: true;
    codigo: true;
  };
}>;

// Alternativa sem duplicar include: inferido do repository (útil se mudar o include lá)
// export type ChamadoRelationAllAlt = Awaited<ReturnType<import('./chamados.repository').ChamadosRepository['findByIdRelationAll']>>;
