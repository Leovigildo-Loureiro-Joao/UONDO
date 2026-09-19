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
    @IsOptional()
    estado!: string;

    @IsEmail()
    @IsOptional()
    prioridade!: string;

    @IsString()
    @IsOptional()
    tipoServico!: string;

    @IsNumber()
    @IsOptional()
    orcamento!: number

    @IsString()
    @IsNotEmpty()
    descricaoProblema!:string

    @IsString()
    @IsOptional()
    categoriaProblema!:string

    @IsDate()
    @IsOptional()
    dataAgendada!:Date

    @IsUUID()
    @IsOptional()
    tecnicoResponsavel!:string

    @IsDate()
    @IsNotEmpty()
    dataEnvio!:Date


}