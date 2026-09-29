import { IsDate, IsEmail, IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID } from "class-validator";
import { ChamadoTech } from "./chamadoTech";

export class ChamadoTechAll extends ChamadoTech{

    @IsUUID()
    @IsNotEmpty()
    id!: string;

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
    observacoesInternas!:string|null


    @IsString()
    @IsNotEmpty()
    localizacao!:string

    @IsString()
    @IsNotEmpty()
    tipoCliente!:string

    @IsString()
    @IsNotEmpty()
    preferenciaAtendimeto!:string

    @IsDate()
    @IsOptional()
    dataConclusao!:Date|null

    @IsUUID()
    @IsOptional()
    triadoPor!:string|null

    @IsUUID()
    @IsOptional()
    abertoPor!:string|null

    @IsString()
    @IsNotEmpty()
    anexos!:{
        caminho:string
        mimeType:string
        file:string
    }[]



}