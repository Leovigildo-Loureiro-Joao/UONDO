import { Injectable } from '@nestjs/common';
import { PreferenciasAtendimentoRepository } from './preferencias_atendimento.repository';
import { CreatePReferenciaAtendimentoDto } from './dto';

@Injectable()
export class PreferenciasAtendimentoService {
    constructor(public repository:PreferenciasAtendimentoRepository){
    }
    
    public findById(id:string) {
        return this.repository.findByComplet(id)
    }
    
    public change(estado:CreatePReferenciaAtendimentoDto,id:string) {
        return this.repository.change(estado,id)
    }

    public findAll() {
        return this.repository.findAll();
    }

    public insert(estado:CreatePReferenciaAtendimentoDto) {
        return this.repository.create(estado)
    }

    public delete(id:string) {
            return this.repository.delete(id);
    }
}
