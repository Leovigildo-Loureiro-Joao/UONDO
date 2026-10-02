import { IsArray, IsBoolean, IsEmail, isEmpty, IsInt, IsNotEmpty, IsOptional, IsString, Max, Min } from 'class-validator'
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

    // Especialidades do técnico (só usadas quando papel == 'tecnico').
    // Vão como CODIGOS (o frontend trabalha com codigos) e o repository
    // resolve para IDs. Separado dos *Ids para não confundir com UUIDs.
    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    servicosCodigos?: string[];

    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    categoriasCodigos?: string[];

    // Capacidade de chamados em simultâneo (só técnico; default 5).
    @IsOptional()
    @IsInt()
    @Min(1)
    @Max(20)
    capacidadeMax?: number;
}