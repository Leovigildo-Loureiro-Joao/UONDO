import { IsDate, IsEmail, IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID } from "class-validator";

export class ChamadoTech{

    @IsString()
    @IsNotEmpty()
    codigo!: string;

    @IsString()
    @IsNotEmpty()
    empresa!: string;

    @IsString()
    @IsNotEmpty()
    nome!: string;

    @IsString()
    @IsNotEmpty()
    estado!: string;

    @IsEmail()
    @IsNotEmpty()
    prioridade!: string;

    @IsString()
    @IsNotEmpty()
    tipoServico!: string;

    @IsNumber()
    @IsOptional()
    orcamento!: number

    @IsString()
    @IsNotEmpty()
    descricaoProblema!:string

    @IsString()
    @IsNotEmpty()
    categoriaProblema!:string

    @IsDate()
    @IsOptional()
    dataAgendada!:Date

    @IsUUID()
    @IsOptional()
    tecnicoResponsavel!:string

}