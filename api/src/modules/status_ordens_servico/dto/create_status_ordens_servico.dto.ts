
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { StatusOrdemServicoCreateInput } from 'generated/prisma/models';
export class CreateStatusOrdensServicoDto implements StatusOrdemServicoCreateInput{
    
    @IsString()
    @IsNotEmpty()
    codigo!: string;
    @IsString()
    @IsNotEmpty()
    nome!: string;
    @IsString()
    @IsNotEmpty()
    cor!: string;
    @IsString()
    @IsNotEmpty()
    ordem!: number;
    @IsOptional()
    ehFinal?: boolean | undefined;
    @IsString()
    @IsNotEmpty()
    descricao?: string | null | undefined;

    

}
