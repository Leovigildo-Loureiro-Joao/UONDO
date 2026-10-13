import { IsString, MinLength, IsNumber, Min, IsIn, IsOptional, IsDateString } from "class-validator"

export class UpdateOrcamentoDto {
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
