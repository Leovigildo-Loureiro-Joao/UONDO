import { CategoriaProblema,ChamadoPrioridade, ChamadoEstado, Cliente, Perfil, PreferenciaAtendimento, TipoServico} from "generated/prisma/browser";

export interface Chamados {
 id: string;
 createdAt: Date;
 updatedAt: Date;
 codigo: string | null;
 descricaoProblema: string;
 dataConclusao: Date | null;
 urgenciaRelatada: string;
 observacoesInternas: string | null;
 cliente: Cliente |null;
 tipoServico: TipoServico|null;
 categoriaProblema: CategoriaProblema|null;
 prioridade: ChamadoPrioridade|null;
 estado: ChamadoEstado|null;
 preferenciaAtendimento: PreferenciaAtendimento|null;
 aberturaCanal: string;
 tecnicoResponsavel: Perfil| null;
 abertoPorPerfil: Perfil| null;
 triadoPorPerfil: Perfil | null;
 dataAgendamentoDiagnostico: Date | null;
}
