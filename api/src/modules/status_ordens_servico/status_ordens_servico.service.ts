import { Injectable } from '@nestjs/common';
import { StatusOrdensServicoRepository } from './status_ordens_servico.repository';
import { CreateStatusOrdensServicoDto } from './dto';

@Injectable()
export class StatusOrdensServicoService {
    constructor(public repository:StatusOrdensServicoRepository){
    }
    
    public findById(id:string) {
        return this.repository.findByComplet(id)
    }
    
    public change(estado:CreateStatusOrdensServicoDto,id:string) {
        return this.repository.change(estado,id)
    }

    public findAll() {
        return this.repository.findAll();
    }

    public insert(estado:CreateStatusOrdensServicoDto) {
        return this.repository.create(estado)
    }

    public delete(id:string) {
            return this.repository.delete(id);
    }

    public findAllDef() {
        return this.repository.findAllDef();
    }

    
}
    
