import { IsBoolean, IsEmail, IsNotEmpty, IsOptional, IsString, IsUUID } from "class-validator";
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
}