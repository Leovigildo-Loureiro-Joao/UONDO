import { Injectable } from '@nestjs/common';
import { ChamadoPrioridadesRepository } from './chamado_prioridades.repository';
import { CreateChamadoPrioridadeDto } from './dto';

@Injectable()
export class ChamadoPrioridadesService {
    constructor(public repository:ChamadoPrioridadesRepository){
    }
    
    public findById(id:string) {
        return this.repository.findByComplet(id)
    }
    
    public change(estado:CreateChamadoPrioridadeDto,id:string) {
        return this.repository.change(estado,id)
    }

    public findAll() {
        return this.repository.findAll();
    }

    public insert(estado:CreateChamadoPrioridadeDto) {
        return this.repository.create(estado)
    }

    public delete(id:string) {
            return this.repository.delete(id);
    }

    public findAllDef() {
        return this.repository.findAllDef();
    }

}
