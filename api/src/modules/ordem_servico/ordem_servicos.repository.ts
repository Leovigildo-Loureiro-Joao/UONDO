import { Injectable } from '@nestjs/common';
import { CreateOrdemServicoDto } from './dto';
import { UpdateOrdemServicoDto } from './dto';

@Injectable()
export class OrdemServicosRepository {
  create(createOrdemServicoDto: CreateOrdemServicoDto) {
    return 'This action adds a new ';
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
