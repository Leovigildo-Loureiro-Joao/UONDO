import { IsNotEmpty, IsOptional, IsString, IsUUID } from "class-validator";
import { AtendimentoDto } from "./atendimento.dto";

export class AtendimentoFullDto extends AtendimentoDto{

    @IsOptional()
    @IsString()
    relatorio?:string

    @IsOptional()
    @IsString()
    anexos?:string

}
