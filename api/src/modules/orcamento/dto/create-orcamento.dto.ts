import { IsUUID, IsNotEmpty, IsOptional, IsString, MinLength, IsNumber, Min, IsIn, IsDateString } from "class-validator"

export class CreateOrcamentoDto {

    @IsUUID() 
    @IsNotEmpty()
    chamadoId!:string

    @IsUUID() 
    @IsOptional()
    atendimentoId!:string
    
    @IsString() 
    @MinLength(10)
    descricao!:string	

    @IsNumber() 
    @Min(0)
    valorTotal!:number

    @IsIn(['AOA','USD'])
    moeda!:string	

    @IsString() 
    @IsOptional()
    observacoes?:string	

    @IsDateString() 
    @IsOptional() 
    dataValidade?:Date		
}
