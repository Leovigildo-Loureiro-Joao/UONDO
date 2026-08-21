import { IsEmail, IsNotEmpty, IsNumber, IsString } from "class-validator";
import { AbrtChamadoDto } from "./abrirChamados.dto";
import { ChmadoHistoricoDto } from "src/chamado_historico/dto";

export class ChamadoTech extends ChmadoHistoricoDto{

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
    estados!: string;

    @IsEmail()
    @IsNotEmpty()
    prioridade!: string;

    @IsString()
    @IsNotEmpty()
    servico!: string;

    @IsString()
    @IsNotEmpty()
    tecnico!: string;

    @IsString()
    @IsNotEmpty()
    categoria!: string

    @IsNumber()
    orcamento!: number

    @IsString()
    @IsNotEmpty()
    descricaoProblema!:string
}