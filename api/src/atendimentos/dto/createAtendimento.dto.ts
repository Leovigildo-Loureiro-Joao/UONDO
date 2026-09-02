import { IsNotEmpty, IsOptional, IsString, IsUUID } from "class-validator";
import { AtendimentoCreateInput, ChamadoAnexoCreateNestedManyWithoutAtendimentoInput, ChamadoCreateNestedOneWithoutAtendimentoInput, OrcamentoCreateNestedOneWithoutAtendimentoInput, OrdemServicoCreateNestedOneWithoutAtendimentoInput, PerfilCreateNestedOneWithoutAtendimentosTecnicoInput, PreferenciaAtendimentoCreateNestedOneWithoutAtendimentosInput, RelatorioCreateNestedOneWithoutAtendimentoInput } from "generated/prisma/models";

export class CreateAtendimentoDto{

    @IsNotEmpty()
    @IsString()
    diagnostico!: string;

    @IsOptional()
    @IsString()
    observacoesTecnicas?: string | null;

    @IsOptional()
    @IsString()
    dataInicio?: Date | null ;

    @IsOptional()
    @IsString()
    dataFim?: Date | null;

    @IsNotEmpty()
    @IsUUID()
    chamadoId!: string

    @IsOptional()
    @IsString()
    modalidadeExecucaoId?: string;

    @IsOptional()
    @IsString()
    tecnicoResponsavel?: string;

    @IsOptional()
    @IsString()
    anexos?: string;

    @IsOptional()
    @IsString()
    orcamentoId?: string;

    @IsOptional()
    @IsString()
    ordemServicoId?: string;

    @IsOptional()
    @IsString()
    relatorioId?: string;
  
}
