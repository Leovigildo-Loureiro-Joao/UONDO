
import { IsNotEmpty, IsString } from 'class-validator';
import { TipoClienteCreateInput } from 'generated/prisma/models';
export class CreateTipoClientesDto implements TipoClienteCreateInput{
    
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
