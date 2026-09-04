import { IsNotEmpty, IsOptional, IsString, IsUUID } from "class-validator"
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger"

export class TriarChamadoDto {

    @ApiPropertyOptional()
    @IsUUID()
    @IsOptional()
    triadoPor!:string

    @ApiProperty({ example: 'Verificado, agendar diagnóstico' })
    @IsString()
    @IsNotEmpty()
    observacoesInternas!:string

    @ApiProperty({ example: 'alta' })
    @IsString()
    @IsNotEmpty()
    prioridade!: string;

    @ApiProperty({ example: 'uondo_fix' })
    @IsString()
    @IsNotEmpty()
    tipoServico!: string;

    @ApiProperty({ example: '2026-09-10T10:00:00.000Z' })
    @IsString()
    @IsNotEmpty()
    dataAgendamentoDiagnostico!: Date
}
