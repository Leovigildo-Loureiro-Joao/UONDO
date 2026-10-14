import { BadRequestException, HttpException, Injectable } from '@nestjs/common';
import { OrcamentoRepository } from './orcamento.repository';
import { CreateOrcamentoDto, UpdateOrcamentoDto } from './dto';
import { ChamadosRepository } from '../chamados/chamados.repository';

@Injectable()
export class OrcamentoService {

    
  constructor(
    public repository:OrcamentoRepository,
    public chamadoRepo:ChamadosRepository

  ) {
  }

  public async enviar(id: string, user: any) {
     try {
      const orcamento=await this.repository.updateState(id,2,user)
      await this.chamadoRepo.updateState(orcamento.chamado.id,5)
      return orcamento
    } catch (error) {
      if (error instanceof HttpException) throw error
      throw new BadRequestException("Check your data because It is not valited") 
    }
  }

  create(createOrcamentoDto: CreateOrcamentoDto,user:any) {
    try {
      return this.repository.create(createOrcamentoDto,user)  
    } catch (error) {
      throw new BadRequestException("Check your data because It is not valited") 
    }
  }

  findAll(page=1,limit=20,status?:string) {
    return this.repository.findAll(Number(page) || 1, Number(limit) || 20, status?.trim() ? status.trim() : undefined)
  }

  findOne(id: number) {
    return `This action returns a #id `;
  }

  update(id: string, updateOrcamentoDto: UpdateOrcamentoDto) {
    try {
      return this.repository.update(id,updateOrcamentoDto)  
    } catch (error) {
      if (error instanceof HttpException) throw error
      throw new BadRequestException("Check your data because It is not valited") 
    }
  }

  remove(id: number) {
    return `This action removes a #id `;
  }


}
