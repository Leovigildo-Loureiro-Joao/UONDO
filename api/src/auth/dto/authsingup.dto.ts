import { IsBoolean, IsEmail, isEmpty, IsNotEmpty, IsString, IsUUID, Max, Min } from 'class-validator'
import { AuthSingInDto } from './authsingin.dto';

export class AuthSingUpDto extends AuthSingInDto{

    @IsNotEmpty()
    @IsString()
    nome: string;
    @IsString()
    telefone: string | null;

    @IsString()
    cargo: string | null;

    @IsNotEmpty()
    @IsString()
    papel :string;


    auth_token! :string;

   constructor(email:string, password:string,nome:string,telefone:string,cargo:string,papel:string) {
    super(email,password)
    this.nome=nome;
    this.cargo=cargo;
    this.telefone=telefone;
    this.papel=papel;
   }

  
   
}