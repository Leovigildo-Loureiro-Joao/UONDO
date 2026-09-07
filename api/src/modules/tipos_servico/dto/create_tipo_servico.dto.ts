
import { IsNotEmpty, IsString } from 'class-validator';
import {TipoServicoCreateInput } from 'generated/prisma/models';
export class CreateTipoServicoDto implements TipoServicoCreateInput{
    
    @IsString()
    @IsNotEmpty()
    codigo!: string;
    @IsString()
    @IsNotEmpty()
    nome!: string;

    @IsString()
    @IsNotEmpty()
    descricao?: string | null | undefined;

    

}
