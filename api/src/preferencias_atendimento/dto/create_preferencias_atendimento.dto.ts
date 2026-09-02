
import { IsNotEmpty, IsString } from 'class-validator';
import { PreferenciaAtendimentoCreateInput } from 'generated/prisma/models';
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
