import { IsEmail, IsNotEmpty, IsString, Max, Min } from 'class-validator'

export class AuthSingInDto {

    @IsEmail()
    @IsNotEmpty()
    @IsString()
    email!:string
    
    @IsNotEmpty()
    @IsString()
    password!:string


   
}