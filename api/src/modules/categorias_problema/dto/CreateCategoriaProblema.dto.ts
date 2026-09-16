import { IsNotEmpty, IsString } from 'class-validator';
import { CategoriaProblemaCreateInput } from 'generated/prisma/models/CategoriaProblema';
export class CategoriaProblemaDto implements CategoriaProblemaCreateInput{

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
