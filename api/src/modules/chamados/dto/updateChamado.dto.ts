import { IsDateString, IsOptional, IsString, IsUUID } from "class-validator"
import { ApiPropertyOptional } from "@nestjs/swagger"

export class UpdateChamadoDto {
    @ApiPropertyOptional({ example: 'Atualização da descrição' })
    @IsOptional()
    @IsString()
    descricaoProblema?: string

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    urgenciaRelatada?: string

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    observacoesInternas?: string

    @ApiPropertyOptional({ example: '2026-09-10T10:00:00.000Z' })
    @IsOptional()
    @IsDateString()
    dataAgendamentoDiagnostico?: string

    @ApiPropertyOptional()
    @IsOptional()
    @IsDateString()
    dataConclusao?: string

    @ApiPropertyOptional({ description: 'codigo preferencia_atendimento' })
    @IsOptional()
    @IsString()
    preferenciaAtendimento?: string

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    tipoServico?: string

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    categoriaProblema?: string

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    prioridade?: string

    @ApiPropertyOptional({ description: 'codigo do estado' })
    @IsOptional()
    @IsString()
    estado?: string

    @ApiPropertyOptional()
    @IsOptional()
    @IsUUID()
    tecnicoResponsavelId?: string
}
