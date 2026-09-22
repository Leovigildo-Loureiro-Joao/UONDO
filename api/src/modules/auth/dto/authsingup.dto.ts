import { IsBoolean, IsEmail, isEmpty, IsNotEmpty, IsOptional, IsString, IsUUID, Max, Min } from 'class-validator'
import { AuthSingInDto } from './authsingin.dto';

export class AuthSingUpDto extends AuthSingInDto{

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


    @IsOptional()
    @IsBoolean()
    ativo!:boolean;

   
}