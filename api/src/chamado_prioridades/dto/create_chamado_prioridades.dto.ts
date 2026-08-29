
import { IsBoolean, IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { ChamadoPrioridadeCreateInput } from 'dist/generated/prisma/models/ChamadoPrioridade';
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


    

}
