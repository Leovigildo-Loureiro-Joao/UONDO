import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID } from "class-validator";
import { ChamadoCreateNestedManyWithoutEstadoInput, ChamadoEstadoCreateInput, RelatorioCreateNestedManyWithoutEstadoFinalInput } from "generated/prisma/models";

export class ChamadoEstadoCreateDto implements ChamadoEstadoCreateInput {
    @IsOptional()
    @IsUUID()
    id?: string | undefined;

    @IsString()
    @IsNotEmpty()
    codigo!: string;

    @IsString()
    @IsNotEmpty()
    nome!: string;

    @IsNumber()
    @IsNotEmpty()
    ordem!: number;

    @IsOptional()
    @IsBoolean()
    ehFinal?: boolean | undefined;

    @IsOptional()
    @IsBoolean()
    destacarPainel?: boolean | undefined;

    @IsString()
    @IsOptional()
    descricao?: string | null | undefined;

    @IsString()
    @IsOptional()
    createdAt?: string | Date | undefined;
    
    @IsString()
    @IsOptional()
    updatedAt?: string | Date | undefined;

    @IsOptional()
    chamados?: ChamadoCreateNestedManyWithoutEstadoInput | undefined;

    @IsOptional()
    relatorios?: RelatorioCreateNestedManyWithoutEstadoFinalInput | undefined;

}
