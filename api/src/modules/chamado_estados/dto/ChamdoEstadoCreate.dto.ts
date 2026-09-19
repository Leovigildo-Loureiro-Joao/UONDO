import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID } from "class-validator";
import { ChamadoEstadoCreateInput } from "generated/prisma/models";

export class ChamadoEstadoCreateDto implements ChamadoEstadoCreateInput {

    @IsString()
    @IsNotEmpty()
    codigo!: string;

    @IsString()
    @IsNotEmpty()
    nome!: string;

    @IsString()
    @IsNotEmpty()
    cor!: string;

    @IsNumber()
    @IsNotEmpty()
    ordem!: number;

    @IsOptional()
    @IsBoolean()
    ehFinal?: boolean | undefined;

    @IsOptional()
    @IsBoolean()
    destacarPainel?: boolean | undefined;

    @IsString()
    @IsOptional()
    descricao?: string | null | undefined;
}
