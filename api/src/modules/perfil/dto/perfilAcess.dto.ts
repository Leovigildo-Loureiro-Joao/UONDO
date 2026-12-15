import { IsBoolean, IsDate, IsNotEmpty, IsOptional, IsString, IsUUID } from "class-validator";

export class  PerfilAcessDto
{
    @IsNotEmpty()
    @IsUUID()
    id!: string;
    @IsNotEmpty()
    @IsString()
    nome!: string;
    @IsNotEmpty()
    @IsString()
    email!: string | null;
    @IsNotEmpty()
    @IsString()
    telefone!: string | null;
    @IsNotEmpty()
    @IsString()
    cargo!: string | null;
    @IsNotEmpty()
    @IsString()
    papel!:string | null;
    @IsNotEmpty()
    @IsBoolean()
    ativo!: string|"ativo"|"inativo";
    @IsNotEmpty()
    @IsDate()
    createdAt!: Date;
    @IsOptional()
    @IsDate()
    ultimoAcesso?: Date|null;
}