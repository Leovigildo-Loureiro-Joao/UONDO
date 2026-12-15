 
  import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, Matches } from "class-validator";
  
  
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
     @Matches(/^\+?[0-9\s\-\(\)]{9,20}$/, { message: "Telefone deve ter 9-15 dígitos, ex: +244 923 000 000" })
     telefone!: string;

     @IsString()
     @IsNotEmpty()
     localizacao!: string;

     @IsString()
     @IsOptional()
     tipoCliente?: string;
  
  }
 
 
 
 


