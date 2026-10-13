import { BadRequestException, Injectable } from '@nestjs/common';
import { OrcamentoRepository } from './orcamento.repository';
import { CreateOrcamentoDto, UpdateOrcamentoDto } from './dto';

@Injectable()
export class OrcamentoService {
    
    constructor(public repository:OrcamentoRepository) {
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
          throw new BadRequestException("Check your data because It is not valited") 
        }
      }
    
      remove(id: number) {
        return `This action removes a #id `;
      }

  
}
