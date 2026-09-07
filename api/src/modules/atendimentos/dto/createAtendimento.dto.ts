import { IsNotEmpty, IsOptional, IsString, IsUUID } from "class-validator";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class CreateAtendimentoDto{

    @ApiProperty({ example: 'Falha na placa mãe identificada' })
    @IsNotEmpty()
    @IsString()
    diagnostico!: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    observacoesTecnicas?: string | null;

    @ApiPropertyOptional({ example: '2026-09-10T08:00:00.000Z' })
    @IsOptional()
    @IsString()
    dataInicio?: Date | null ;

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    dataFim?: Date | null;

    @ApiProperty({ description: 'ID do chamado' })
    @IsNotEmpty()
    @IsUUID()
    chamadoId!: string

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    modalidadeExecucaoId?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    tecnicoResponsavel?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    anexos?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    orcamentoId?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    ordemServicoId?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    relatorioId?: string;
  
}
