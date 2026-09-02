import { IsNotEmpty, IsOptional, IsString, IsUUID } from "class-validator";

export class AtendimentoDto {

    @IsNotEmpty()
    @IsString()
    diagnostico?: string;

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
    chamado?: string

    @IsOptional()
    @IsString()
    modalidadeExecucao?: string;

    @IsOptional()
    @IsString()
    tecnicoResponsavel?: string;

    @IsOptional()
    @IsString()
    orcamento?: string;

    @IsOptional()
    @IsString()
    ordemServico?: string;

}
