import { IsOptional, IsString, IsUUID } from "class-validator";
import { ApiPropertyOptional } from "@nestjs/swagger";

export class UpdateAtendimentoDto {

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    diagnostico?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    observacoesTecnicas?: string | null;

    @ApiPropertyOptional()
    @IsOptional()
    dataInicio?: Date | string | null ;

    @ApiPropertyOptional()
    @IsOptional()
    dataFim?: Date | string | null;

    @ApiPropertyOptional()
    @IsOptional()
    @IsUUID()
    chamadoId?: string

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    modalidadeExecucaoId?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsUUID()
    tecnicoResponsavelId?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    anexos?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsUUID()
    orcamentoId?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsUUID()
    ordemServicoId?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    relatorioId?: string;

}
