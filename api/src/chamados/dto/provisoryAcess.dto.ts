import { IsEmail, IsNotEmpty, IsString } from 'class-validator'

export class ProvisoryAcessDto {

    @IsEmail()
    @IsNotEmpty()
    @IsString()
    email!:string
    
    @IsNotEmpty()
    @IsString()
    codigo!:string

   
}