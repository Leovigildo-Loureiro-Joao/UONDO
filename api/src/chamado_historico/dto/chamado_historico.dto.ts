import { IsDate, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class ChmadoHistoricoDto {

    @IsString()
    @IsNotEmpty()
    evento!:string

    @IsString()
    @IsNotEmpty()
    decricao!:string

    @IsString()
    @IsNotEmpty()
    @IsNotEmpty()
    dados_anteriores!:string

    @IsString()
    @IsOptional()
    dados_novos!:string

    @IsDate()
    created_at!:Date


}