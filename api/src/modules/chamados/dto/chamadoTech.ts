import { IsDate, IsEmail, IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID } from "class-validator";

export class ChamadoTech{

    @IsUUID()
    @IsNotEmpty()
    id!: string;
    
    @IsString()
    @IsNotEmpty()
    preferenciaAtendimeto!:string

    @IsString()
    @IsNotEmpty()
    codigo!: string;


    @IsString()
    @IsNotEmpty()
    nome!: string;

    @IsString()
    @IsOptional()
    estado!: string|null;

    @IsEmail()
    @IsOptional()
    prioridade!: string|null;

    @IsString()
    @IsOptional()
    tipoServico!: string|null;

    @IsNumber()
    @IsOptional()
    orcamento!: number|null

    @IsString()
    @IsNotEmpty()
    descricaoProblema!:string

    @IsString()
    @IsOptional()
    categoriaProblema!:string|null

    @IsDate()
    @IsOptional()
    dataAgendada!:Date|null

    @IsUUID()
    @IsOptional()
    tecnicoResponsavel!:string|null

    @IsUUID()
    @IsOptional()
    triadoPor?:string|null

    @IsDate()
    @IsNotEmpty()
    dataEnvio!:Date


}