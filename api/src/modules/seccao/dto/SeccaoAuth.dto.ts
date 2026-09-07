import { IsBoolean, IsNotEmpty, IsOptional, IsString, IsUUID } from "class-validator";
import { SeccaoCreateInput } from "generated/prisma/models";

export class SeccaoAuthDto{
    @IsOptional()
    @IsUUID()
    id?: string | undefined;

    @IsString()
    @IsNotEmpty()
    hash!: string;

    @IsString()
    @IsNotEmpty()
    expiraEm!: string;

    @IsBoolean()
    @IsNotEmpty()
    revogado!: boolean;

    @IsUUID()
    @IsNotEmpty()
    perfil?: undefined| string;

}
