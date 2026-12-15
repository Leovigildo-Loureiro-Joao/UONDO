
import { StatusOrcamentoCreateInput } from 'generated/prisma/models';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
export class CreateStatusOrcamentoDto implements StatusOrcamentoCreateInput{
    
    @IsString()
    @IsNotEmpty()
    codigo!: string;
    @IsString()
    @IsNotEmpty()
    nome!: string;
    @IsString()
    @IsNotEmpty()
    ordem!: number;
    @IsString()
    @IsNotEmpty()
    cor!: string;
    @IsOptional()
    ehFinal?: boolean | undefined;
    @IsString()
    @IsNotEmpty()
    descricao?: string | null | undefined;

}
