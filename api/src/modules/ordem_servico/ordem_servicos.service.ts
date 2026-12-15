import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateOrdemServicoDto } from './dto';
import { UpdateOrdemServicoDto } from './dto';
import { OrdemServicosRepository } from './ordem_servicos.repository';

@Injectable()
export class OrdemServicosService {

  constructor(public repository:OrdemServicosRepository){

  }

  create(createOrdemServicoDto: CreateOrdemServicoDto) {
    try {
      return this.repository.create(createOrdemServicoDto)  
    } catch (error) {
      throw new BadRequestException("Check your data because It is not valited") 
    }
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
