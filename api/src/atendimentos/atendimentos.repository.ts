import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateAtendimentoDto, UpdateAtendimentoDto } from './dto';
import { AtendimentoDto } from './dto/atendimento.dto';
import { AtendimentoMapper } from './atendimento.mapper';

@Injectable()
export class AtendimentosRepository {
    
  constructor(public prismaService:PrismaService,public mapper:AtendimentoMapper) {        
  }

  public async create(createAtendimentoDto: CreateAtendimentoDto,idPerfil:string) {

    return await this.prismaService.atendimento.create(
      {
        data:{
          diagnostico:createAtendimentoDto.diagnostico,
          dataInicio:createAtendimentoDto.dataInicio,
          dataFim:createAtendimentoDto.dataFim,
          orcamento: {
            connect:{
              id:createAtendimentoDto.orcamentoId              
            }
          },
          modalidadeExecucao:{
            connect:{
              id:createAtendimentoDto.modalidadeExecucaoId
            }
          },
          ordemServico:{
            connect:{
              id:createAtendimentoDto.ordemServicoId              
            }
          },
          chamado:{
            connect:{
              id:createAtendimentoDto.chamadoId
            }
          },
          tecnicoResponsavel:{
            connect:{
              id:createAtendimentoDto.tecnicoResponsavel
            },
          },
          observacoesTecnicas:createAtendimentoDto.observacoesTecnicas,

        }
      }
    );
  }

  public async findAll() {
    const atendimento=await this.prismaService.atendimento.findMany({
      select:{
        diagnostico: true,
        observacoesTecnicas: true,
        dataInicio: true,
        dataFim: true,
        chamado: {
          select:{
            codigo:true
          }
        },
        modalidadeExecucao: {
          select:{
            nome:true
          }
        },
        tecnicoResponsavel: {
          select:{
            nome:true
          }
        },
        orcamento: {
          select:{
            valorTotal:true
          }
        },
        ordemServico: {
          select:{
            codigo:true
          }
        }
      }
    });

    return this.mapper.mapperAtendimentoDto(atendimento)
  }

  public async findOne(id: string) {
    const atendimento=await this.prismaService.atendimento.findMany({
      select:{
        diagnostico: true,
        observacoesTecnicas: true,
        dataInicio: true,
        dataFim: true,
        chamado: {
          select:{
            id:true,
            codigo:true
          }
        },
        modalidadeExecucao: {
          select:{
            nome:true
          }
        },
        tecnicoResponsavel: {
          select:{
            id:true          
          }
        },
        orcamento: {
          select:{
            valorTotal:true
          }
        },
        relatorio:{
          select:{
            codigo:true
          }
        },
        anexos:{
          select:{
            id:true
          }
        },
        ordemServico: {
          select:{
            codigo:true
          }
        }
      }
    });
   return this.mapper.mapperAtendimentoDtoOne(atendimento)
  }

  public async update(id: number, updateAtendimentoDto: UpdateAtendimentoDto) {
    return `This action updates a #id `;
  }

  public async remove(id: string) {
    return `This action removes a #id `;
  }


}
