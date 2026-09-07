import { IsDate, IsEmail, IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID } from "class-validator";
import { ChamadoTech } from "./chamadoTech";

export class ChamadoTechAll extends ChamadoTech{

    @IsString()
    @IsNotEmpty()
    email!: string;

    @IsString()
    @IsNotEmpty()
    telefone!: string;

    @IsString()
    @IsNotEmpty()
    urgenciaRelatada!:string

    @IsString()
    @IsOptional()
    observacoesInternas!:string

    @IsString()
    @IsNotEmpty()
    localizacao!:string

    @IsString()
    @IsNotEmpty()
    preferenciaAtendimeto!:string

    @IsDate()
    dataEnvio!:Date

    @IsDate()
    @IsOptional()
    dataConclusao!:Date

    @IsUUID()
    @IsOptional()
    triadoPor!:string

    @IsUUID()
    @IsOptional()
    abertoPor!:string
}