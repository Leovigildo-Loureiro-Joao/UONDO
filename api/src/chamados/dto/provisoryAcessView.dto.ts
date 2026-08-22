import { IsEmail, IsNotEmpty, IsString, IsUUID } from 'class-validator'

export class ProvisoryAcessViewDto {

    @IsNotEmpty()
    @IsUUID()
    id!:string
    
    @IsNotEmpty()
    @IsString()
    codigo!:string
   
}