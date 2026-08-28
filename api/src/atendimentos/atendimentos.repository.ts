import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateAtendimentoDto, UpdateAtendimentoDto } from './dto';

@Injectable()
export class AtendimentosRepository {
    
    constructor(public prismaService:PrismaService) {        
    }
  create(createAtendimentoDto: CreateAtendimentoDto) {
    return 'This action adds a new ';
  }

  findAll() {
    return `This action returns all s`;
  }

  findOne(id: number) {
    return `This action returns a #id `;
  }

  update(id: number, updateAtendimentoDto: UpdateAtendimentoDto) {
    return `This action updates a #id `;
  }

  remove(id: number) {
    return `This action removes a #id `;
  }
}
