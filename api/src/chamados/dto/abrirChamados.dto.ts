
import { IsEmail, IsEnum, IsNotEmpty, IsString } from "class-validator";
import { LeadClienteDto } from "src/clientes/dto/leadcliente.dto";


export class AbrirChamadoDto extends LeadClienteDto{

    @IsString()
    @IsNotEmpty()
    preferenciaAtendimento!: string;

    @IsString()
    @IsNotEmpty()
    tipoServico!: string;

    @IsString()
    @IsNotEmpty()
    categoriaProblema!: string;

    @IsString()
    @IsNotEmpty()
    prioridade!: string;

    @IsString()
    @IsNotEmpty()
    descricaoProblema!: string;

    @IsString()
    urgenciaRelatada!: string;


}



