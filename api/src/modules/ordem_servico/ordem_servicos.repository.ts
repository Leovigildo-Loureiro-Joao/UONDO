import { Injectable } from '@nestjs/common';
import { CreateOrdemServicoDto } from './dto';
import { UpdateOrdemServicoDto } from './dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class OrdemServicosRepository {

  constructor(public prismaService:PrismaService){

  }


  public async create(createOrdemServicoDto: CreateOrdemServicoDto) {
    
    const status= await this.prismaService.statusOrdemServico.findUnique({
      where :{
        codigo:createOrdemServicoDto.statusCodigo
      }
    })

    const ordem=this.prismaService.ordemServico.create({
      data:{
        descricaoServico:createOrdemServicoDto.descricaoServico,
        atendimentoId:createOrdemServicoDto.atendimentoId,
        chamadoId:createOrdemServicoDto.chamadoId,
        dataConclusao:createOrdemServicoDto.dataPrevisaoConclusao,
        dataInicio:createOrdemServicoDto.dataInicio,
        statusId:status?.id!,
        criadoPorPerfilId:createOrdemServicoDto.tecnicoResponsavelId,
        orcamentoId:createOrdemServicoDto.orcamentoId
      }
    })

    return ordem
  }

  findAll() {
    return `This action returns all s`;
  }

  findOne(id: number) {
    return `This action returns a #id `;
  }

  update(id: number, updateOrdemServicoDto: UpdateOrdemServicoDto) {
    return `This action updates a #id `;
  }

  remove(id: number) {
    return `This action removes a #id `;
  }
}
