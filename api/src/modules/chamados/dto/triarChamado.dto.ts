import { IsDate, IsNotEmpty, IsOptional, IsString, IsUUID } from "class-validator"
import { Type } from "class-transformer"
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger"
import { CategoriaProblema } from '../../../../generated/prisma/browser';

export class TriarChamadoDto {

    @ApiPropertyOptional()
    @IsUUID()
    @IsOptional()
    triadoPor!:string
    
    @ApiPropertyOptional()
    @IsUUID()
    @IsNotEmpty()
    tecnicoResponsavel!:string

    @ApiProperty({ example: 'Verificado, agendar diagnóstico' })
    @IsString()
    @IsNotEmpty()
    observacoesInternas!:string

    @ApiProperty({ example: 'alta' })
    @IsString()
    @IsNotEmpty()
    prioridade!: string;

    @ApiProperty({ example: 'Hardware' })
    @IsString()
    @IsNotEmpty()
    categoriaProblema!: string;

    @ApiProperty({ example: 'uondo_fix' })
    @IsString()
    @IsNotEmpty()
    tipoServico!: string;

    @ApiProperty({ example: '2026-09-10T10:00:00.000Z' })
    @Type(() => Date)
    @IsDate()
    @IsNotEmpty()
    dataAgendamentoDiagnostico!: Date
}
