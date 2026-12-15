 
  import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, IsUUID, Matches } from "class-validator";
  
  
  export class ClienteDataDto {
     
      @IsUUID()
      @IsNotEmpty()
      id!: string;
     
      @IsString()
      @IsNotEmpty()
      nome!: string|null|undefined;

     @IsString()
     @IsNotEmpty()
     empresa!: string;

     @IsEmail()
     @IsNotEmpty()
     email!: string|null|undefined;

     @IsString()
     @IsNotEmpty()
     @Matches(/^\+?[0-9\s\-\(\)]{9,20}$/, { message: "Telefone deve ter 9-15 dígitos, ex: +244 923 000 000" })
     telefone!: string|null|undefined;

     

     @IsString()
     @IsOptional()
     tipoCliente?: string|null|undefined;
  
  }
 
 
 
 


