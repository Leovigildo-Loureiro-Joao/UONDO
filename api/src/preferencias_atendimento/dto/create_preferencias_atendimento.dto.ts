
import { IsNotEmpty, IsString } from 'class-validator';
import {TipoServicoCreateInput } from 'generated/prisma/models';
import { PreferenciaAtendimentoCreateInput } from 'dist/generated/prisma/models/PreferenciaAtendimento';
export class CreatePReferenciaAtendimentoDto implements PreferenciaAtendimentoCreateInput{
    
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
