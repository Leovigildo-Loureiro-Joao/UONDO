import { IsBoolean, IsEmail, IsNotEmpty, IsOptional, IsString, IsUUID } from "class-validator";
import { AuthSingUpDto } from "src/modules/auth/dto";

export class EditPerfilClientDto {
    @IsUUID()
    @IsNotEmpty()
    id!: string;

    @IsNotEmpty()
    @IsString()
    nome!: string;
    
    @IsString()
    @IsOptional()
    telefone!: string | null;

    @IsBoolean()
    @IsOptional()
    ativo!: boolean;

    @IsEmail()
    @IsNotEmpty()
    @IsString()
    email!:string
}