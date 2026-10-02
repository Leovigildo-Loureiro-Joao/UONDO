import { IsArray, IsBoolean, IsEmail, IsInt, IsNotEmpty, IsOptional, IsString, IsUUID, Max, Min } from "class-validator";
import { AuthSingUpDto } from "src/modules/auth/dto";

export class EditPerfilBussinessDto {
    @IsUUID()
    @IsNotEmpty()
    id!: string;

    @IsNotEmpty()
    @IsString()
    nome!: string;
    @IsString()
    @IsOptional()
    telefone!: string | null;

    @IsString()
    @IsOptional()
    cargo!: string | null;

    @IsNotEmpty()
    @IsString()
    papel!:string;

    @IsBoolean()
    @IsOptional()
    ativo!: boolean;

    @IsEmail()
    @IsNotEmpty()
    @IsString()
    email!:string

    // Especialidades (técnico). Quando presentes, as ligações são
    // substituídas; quando ausentes, mantém-se o que existe.
    // Vão como CODIGOS; o repository resolve para IDs.
    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    servicosCodigos?: string[];

    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    categoriasCodigos?: string[];

    @IsOptional()
    @IsInt()
    @Min(1)
    @Max(20)
    capacidadeMax?: number;
}