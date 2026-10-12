import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import { CreateAtendimentoDto, UpdateAtendimentoDto } from './dto';
import { AtendimentoDto } from './dto/atendimento.dto';
import { AtendimentoMapper } from './atendimento.mapper';

@Injectable()
export class AtendimentosRepository {
    
  constructor(public prismaService:PrismaService,public mapper:AtendimentoMapper) {        
  }

  public async create(createAtendimentoDto: CreateAtendimentoDto,idPerfil:string) {
    try {
      const data: any = {
        diagnostico: createAtendimentoDto.diagnostico,
        observacoesTecnicas: createAtendimentoDto.observacoesTecnicas,
        chamado: { connect: { id: createAtendimentoDto.chamadoId } },
        tecnicoResponsavel: { connect: { id: idPerfil } },
      }
      if (createAtendimentoDto.dataInicio) data.dataInicio = new Date(createAtendimentoDto.dataInicio as any)
      if (createAtendimentoDto.dataFim) data.dataFim = new Date(createAtendimentoDto.dataFim as any)
      if (createAtendimentoDto.modalidadeExecucaoId) data.modalidadeExecucao = { connect: { id: createAtendimentoDto.modalidadeExecucaoId } }
      if (createAtendimentoDto.orcamentoId) data.orcamento = { connect: { id: createAtendimentoDto.orcamentoId } }
      if (createAtendimentoDto.ordemServicoId) data.ordemServico = { connect: { id: createAtendimentoDto.ordemServicoId } }

      return await this.prismaService.atendimento.create({ data });
    } catch (error: any) {
      if (error.code === 'P2002') throw new ConflictException('Atendimento já existe para este chamado')
      if (error.code === 'P2003') throw new BadRequestException('Referência inválida (chamado/modalidade/orçamento/ordem não existe)')
      throw new BadRequestException(error.message ?? 'Erro ao criar atendimento')
    }
  }

  public async findOneRaw(id: string) {
    const atendimento = await this.prismaService.atendimento.findUnique({
      where: { id },
      select: {
        id: true,
        diagnostico: true,
        tecnicoResponsavelId: true,
        chamadoId: true,
      }
    });
    if (!atendimento) throw new NotFoundException('Atendimento não encontrado')
    return atendimento
  }

  public async findAll() {
    const atendimento=await this.prismaService.atendimento.findMany({
      orderBy: { createdAt: 'desc' },
      select:{
        id: true,
        diagnostico: true,
        observacoesTecnicas: true,
        dataInicio: true,
        dataFim: true,
        chamadoId: true,
        chamado: {
          select:{
            id: true,
            codigo:true,
            preferenciaAtendimento:true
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

  public async findAllByTecnico(tecnicoId: string) {
    const atendimento=await this.prismaService.atendimento.findMany({
      where: { tecnicoResponsavelId: tecnicoId },
      orderBy: { createdAt: 'desc' },
      select:{
        id: true,
        diagnostico: true,
        observacoesTecnicas: true,
        dataInicio: true,
        dataFim: true,
        chamadoId: true,
        chamado: {
          select:{
            id: true,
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
    const atendimento=await this.prismaService.atendimento.findUnique({
      where: { id },
      select:{
        id: true,
        chamadoId: true,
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
            id: true,
            nome:true
          }
        },
        tecnicoResponsavel: {
          select:{
            id:true,
            nome: true
          }
        },
        orcamento: {
          select:{
            id: true,
            valorTotal:true
          }
        },
        relatorio:{
          select:{
            id: true,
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
            id: true,
            codigo:true
          }
        }
      }
    });
    if (!atendimento) throw new NotFoundException('Atendimento não encontrado')
    return this.mapper.mapperAtendimentoDtoOne(atendimento)
  }

  public async update(id: string, updateAtendimentoDto: UpdateAtendimentoDto) {
    try {
      // Transição do chamado: ao registar o primeiro diagnóstico real,
      // o chamado sai de diagnostico_agendado (3) para em_diagnostico (4)
      const atual = await this.prismaService.atendimento.findUnique({
        where: { id },
        select: {
          diagnostico: true,
          chamadoId: true,
          chamado: { select: { estado: { select: { ordem: true } } } },
        }
      })
      if (!atual) throw new NotFoundException('Atendimento não encontrado')
      const novoDiagnostico = (updateAtendimentoDto.diagnostico ?? '').trim()
      const diagnosticoReal = novoDiagnostico !== '' && novoDiagnostico !== 'por definir'
      const diagnosticoPendente = (atual.diagnostico ?? '').trim() === '' || atual.diagnostico === 'por definir'
      if (diagnosticoReal && diagnosticoPendente && atual.chamado?.estado?.ordem === 3) {
        await this.prismaService.chamado.update({
          where: { id: atual.chamadoId },
          data: { estado: { connect: { ordem: 4 } } },
        })
      }

      const data: any = {}
      if (updateAtendimentoDto.diagnostico !== undefined) data.diagnostico = updateAtendimentoDto.diagnostico
      if (updateAtendimentoDto.observacoesTecnicas !== undefined) data.observacoesTecnicas = updateAtendimentoDto.observacoesTecnicas
      if (updateAtendimentoDto.dataInicio !== undefined) data.dataInicio = updateAtendimentoDto.dataInicio ? new Date(updateAtendimentoDto.dataInicio as any) : null
      if (updateAtendimentoDto.dataFim !== undefined) data.dataFim = updateAtendimentoDto.dataFim ? new Date(updateAtendimentoDto.dataFim as any) : null
      if (updateAtendimentoDto.modalidadeExecucaoId !== undefined) {
        data.modalidadeExecucao = updateAtendimentoDto.modalidadeExecucaoId ? { connect: { id: updateAtendimentoDto.modalidadeExecucaoId } } : { disconnect: true }
      }
      if (updateAtendimentoDto.tecnicoResponsavelId !== undefined) {
        data.tecnicoResponsavel = updateAtendimentoDto.tecnicoResponsavelId ? { connect: { id: updateAtendimentoDto.tecnicoResponsavelId } } : { disconnect: true }
      }
      if (updateAtendimentoDto.chamadoId !== undefined) data.chamado = { connect: { id: updateAtendimentoDto.chamadoId } }
      // orcamento e ordemServico normalmente não mudam, mas permitimos
      if (updateAtendimentoDto.orcamentoId !== undefined) {
        data.orcamento = updateAtendimentoDto.orcamentoId ? { connect: { id: updateAtendimentoDto.orcamentoId } } : { disconnect: true }
      }
      if (updateAtendimentoDto.ordemServicoId !== undefined) {
        data.ordemServico = updateAtendimentoDto.ordemServicoId ? { connect: { id: updateAtendimentoDto.ordemServicoId } } : { disconnect: true }
      }

      return await this.prismaService.atendimento.update({
        where: { id },
        data,
      })
    } catch (error: any) {
      if (error instanceof NotFoundException) throw error
      if (error.code === 'P2025') throw new NotFoundException('Atendimento não encontrado')
      if (error.code === 'P2003') throw new BadRequestException('Referência inválida')
      throw new BadRequestException(error.message ?? 'Erro ao atualizar atendimento')
    }
  }

  public async remove(id: string) {
    try {
      return await this.prismaService.atendimento.delete({
        where: { id }
      })
    } catch (error: any) {
      if (error.code === 'P2025') throw new NotFoundException('Atendimento não encontrado')
      if (error.code === 'P2003') throw new ConflictException('Não é possível deletar: atendimento possui vínculos (orçamento/ordem/relatório)')
      throw new BadRequestException(error.message ?? 'Erro ao deletar atendimento')
    }
  }


}
