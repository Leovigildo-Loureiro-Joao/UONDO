 
 import { IsEmail, IsEnum, IsNotEmpty, IsString } from "class-validator";
 
 
 export class LeadClienteDto {
    
    @IsString()
    @IsNotEmpty()
    nome!: string;

    @IsString()
    @IsNotEmpty()
    empresa!: string;

    @IsEmail()
    @IsNotEmpty()
    email!: string;

    @IsString()
    @IsNotEmpty()
    telefone!: string;

    @IsString()
    @IsNotEmpty()
    localizacao!: string;
 
 }
 
 
 
 


