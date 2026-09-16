import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import { DEFAULT_CATEGORIA_PROBLEMA } from './categorias_problema.data';
import { CategoriasProblemaRepository } from './categorias_problema.repository';
import { CategoriaProblemaDto } from './dto';

@Injectable()
export class CategoriasProblemaService {
    constructor(public repository:CategoriasProblemaRepository){
        }
        
    public findById(id:string) {
        return this.repository.findByComplet(id)
    }
    
    public change(estado:CategoriaProblemaDto,id:string) {
        return this.repository.change(estado,id)
    }

    public findAll() {
        return this.repository.findAll();
    }

    public insert(estado:CategoriaProblemaDto) {
        return this.repository.create(estado)
    }

    public delete(id:string) {
            return this.repository.delete(id);
    }

    public findAllDef() {
        return this.repository.findAllDef();
    }
}
