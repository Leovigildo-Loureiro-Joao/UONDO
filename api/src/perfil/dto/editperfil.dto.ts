import { IsBoolean, IsNotEmpty, IsOptional, IsString, IsUUID } from "class-validator";
import { AuthSingUpDto } from "src/auth/dto";

export class EditPerfilDto extends AuthSingUpDto{
    @IsUUID()
    @IsNotEmpty()
    id!: string;
    @IsUUID()
    @IsNotEmpty()
    papelId!: string;
    @IsString()
    @IsNotEmpty()
    hash!: string ;
    @IsString()
    @IsOptional()
    ativo!: boolean;
}