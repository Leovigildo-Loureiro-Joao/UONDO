import { Injectable } from '@nestjs/common';
import { TiposServicoRepository } from './tipos_servico.repository';
import { CreateTipoServicoDto } from './dto';


@Injectable()
export class TiposServicoService {
    constructor(public repository:TiposServicoRepository){
    }
    
    public findById(id:string) {
        return this.repository.findByComplet(id)
    }
    
    public change(estado:CreateTipoServicoDto,id:string) {
        return this.repository.change(estado,id)
    }

    public findAll() {
        return this.repository.findAll();
    }

    public insert(estado:CreateTipoServicoDto) {
        return this.repository.create(estado)
    }

    public delete(id:string) {
            return this.repository.delete(id);
    }

    public findAllDef() {
        return this.repository.findAllDef();
    }
}
