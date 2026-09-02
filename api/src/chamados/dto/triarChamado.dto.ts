import { IsNotEmpty, IsOptional, IsString, IsUUID } from "class-validator"

export class TriarChamadoDto {

    @IsUUID()
    @IsOptional()
    triadoPor!:string

    @IsString()
    @IsNotEmpty()
    observacoesInternas!:string

    @IsString()
    @IsNotEmpty()
    dataAgendamentoDiagnostico!: Date
}
