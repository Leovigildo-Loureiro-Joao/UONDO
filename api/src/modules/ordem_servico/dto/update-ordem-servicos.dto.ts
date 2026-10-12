import { IsDate, IsOptional, IsString, IsUUID } from "class-validator";

export class UpdateOrdemServicoDto {

    @IsUUID()
    @IsOptional()
    atendimentoId!:string;
  
    @IsUUID()
    @IsOptional()
    orcamentoId!:string;
  
    @IsUUID()
    @IsOptional()
    tecnicoResponsavelId!:string;
  
    @IsUUID()
    @IsOptional()
    descricaoServico!:string;
  
    @IsString()
    @IsOptional()
    observacoes!:string;
  
    @IsString()
    @IsOptional()
    instrucoesEspeciais!:string;
  
    @IsDate()
    @IsOptional()
    dataInicio!:Date; 
  
    @IsDate()
    @IsOptional()
    dataPrevisaoConclusao!:Date;
  
    @IsString()
    @IsOptional()
    meetUrl!:string; 
  
    @IsString()
    statusCodigo!:string;
  }
