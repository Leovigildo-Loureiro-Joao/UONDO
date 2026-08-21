import { IsDate, IsNotEmpty, IsOptional, IsString } from "class-validator";
import { AbrtChamadoDto } from "./abrirChamados.dto";

export class ChamadoCliente extends AbrtChamadoDto{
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