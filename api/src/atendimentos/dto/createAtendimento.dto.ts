import { AtendimentoCreateInput, ChamadoAnexoCreateNestedManyWithoutAtendimentoInput, ChamadoCreateNestedOneWithoutAtendimentoInput, OrcamentoCreateNestedOneWithoutAtendimentoInput, OrdemServicoCreateNestedOneWithoutAtendimentoInput, PerfilCreateNestedOneWithoutAtendimentosTecnicoInput, PreferenciaAtendimentoCreateNestedOneWithoutAtendimentosInput, RelatorioCreateNestedOneWithoutAtendimentoInput } from "generated/prisma/models";

export class CreateAtendimentoDto{
    id!: string | undefined;
    diagnostico!: string;
    observacoesTecnicas?: string | null | undefined;
    dataInicio?: string | Date | null | undefined;
    dataFim?: string | Date | null | undefined;
    createdAt?: string | Date | undefined;
    updatedAt?: string | Date | undefined;
    chamadoId!: string
    modalidadeExecucao?: PreferenciaAtendimentoCreateNestedOneWithoutAtendimentosInput | undefined;
    tecnicoResponsavel?: PerfilCreateNestedOneWithoutAtendimentosTecnicoInput | undefined;
    anexos?: ChamadoAnexoCreateNestedManyWithoutAtendimentoInput | undefined;
    orcamento?: OrcamentoCreateNestedOneWithoutAtendimentoInput | undefined;
    ordemServico?: OrdemServicoCreateNestedOneWithoutAtendimentoInput | undefined;
    relatorio?: RelatorioCreateNestedOneWithoutAtendimentoInput | undefined;
  
}
