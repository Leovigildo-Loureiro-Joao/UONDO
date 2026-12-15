import { IsArray, IsBoolean, IsEmail, isEmpty, IsInt, IsNotEmpty, IsOptional, IsString, Max, Min } from 'class-validator'
import { AuthSingInDto } from './authsingin.dto';

export class AuthClienteSingUpDto extends AuthSingInDto{

    @IsNotEmpty()
    @IsString()
    nome!: string;

    @IsString()
    @IsOptional()
    telefone!: string | null;

    @IsString()
    @IsOptional()
    tipoCliente!: string | null;

    @IsString()
    @IsOptional()
    empresa!: string | null;

    @IsString()
    @IsOptional()
    localizacao!: string | null;

    @IsOptional()
    @IsBoolean()
    ativo!:boolean;
}