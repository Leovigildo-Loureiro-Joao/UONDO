
import { IsBoolean, IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { ChamadoPrioridadeCreateInput } from 'generated/prisma/models';
export class CreateChamadoPrioridadeDto implements ChamadoPrioridadeCreateInput{
    
    @IsString()
    @IsNotEmpty()
    codigo!: string;
    @IsString()
    @IsNotEmpty()
    nome!: string;
    @IsString()
    @IsNotEmpty()
    descricao?: string | null | undefined;
    @IsBoolean()
    destacarPainel?: boolean | undefined;
    @IsNumber()
    @IsNotEmpty()
    nivel!: number;
    @IsString()
    @IsNotEmpty()
    cor!: string;

    

}
