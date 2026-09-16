import { Injectable } from '@nestjs/common';
import { StatusOrcamentoRepository } from './status_orcamentos.repository';
import { CreateStatusOrcamentoDto } from './dto';

@Injectable()
export class StatusOrcamentosService {
    constructor(public repository:StatusOrcamentoRepository){
    }

    public findById(id:string) {
        return this.repository.findByComplet(id)
    }
    
    public change(estado:CreateStatusOrcamentoDto,id:string) {
        return this.repository.change(estado,id)
    }

    public findAll() {
        return this.repository.findAll();
    }

    public insert(estado:CreateStatusOrcamentoDto) {
        return this.repository.create(estado)
    }

    public delete(id:string) {
            return this.repository.delete(id);
    }

    public findAllDef() {
        return this.repository.findAllDef();
    }

 
}
