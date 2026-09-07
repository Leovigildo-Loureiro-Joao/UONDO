
import { IsNotEmpty, IsString } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";
import { LeadClienteDto } from "src/modules/clientes/dto/leadcliente.dto";


export class AbrirChamadoDto extends LeadClienteDto{

    @ApiProperty({ example: 'presencial', description: 'codigo preferencia_atendimento' })
    @IsString()
    @IsNotEmpty()
    preferenciaAtendimento!: string;

    @ApiProperty({ example: 'cliente' })
    @IsString()
    @IsNotEmpty()
    categoriaProblema!: string;

    @ApiProperty({ example: 'Computador não liga' })
    @IsString()
    @IsNotEmpty()
    descricaoProblema!: string;

    @ApiProperty({ example: 'urgente' })
    @IsString()
    urgenciaRelatada!: string;


}



