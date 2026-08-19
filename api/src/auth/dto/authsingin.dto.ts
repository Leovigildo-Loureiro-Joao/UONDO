import { IsEmail, IsNotEmpty, IsString, Max, Min } from 'class-validator'

export class AuthSingInDto {

    @IsEmail()
    @IsNotEmpty()
    @IsString()
    email:string
    
    @IsNotEmpty()
    @IsString()
    password:string

   constructor(email:string, password:string) {
    this.email= email;
    this.password= password;
   }

   
}