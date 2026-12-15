import { IsDate, IsNotEmpty, IsOptional, IsString } from "class-validator";
import { AbrirChamadoDto } from "./abrirChamados.dto";

export class ChamadoCliente extends AbrirChamadoDto{
    @IsString()
    @IsNotEmpty()
    estado!:string

    @IsString()
    @IsNotEmpty()
    codigo!:string

    @IsDate()
    @IsOptional()
    dataEnvio!:Date|null

    @IsDate()
    @IsOptional()
    dataConclusao!:Date|null

    @IsDate()
    @IsOptional()
    dataAgendada!:Date|null
}