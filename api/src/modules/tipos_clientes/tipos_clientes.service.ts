import { Injectable, BadRequestException } from '@nestjs/common';

import { TiposClienteRepository } from './tipos_cliente.repository';
import { CreateTipoClientesDto } from './dto';

@Injectable()
export class TiposClientesService {
    constructor(public repository:TiposClienteRepository){
    }
    
    public findById(id:string) {
        return this.repository.findByComplet(id)
    }
    
    public change(estado:CreateTipoClientesDto,id:string) {
        return this.repository.change(estado,id)
    }

    public findAll(codigo:string|null) {
        return this.repository.findAll(codigo);
    }

    public findAllDef() {
        return this.repository.findAllDef();
    }
    

    public insert(estado:CreateTipoClientesDto) {
        return this.repository.create(estado)
    }

    public delete(id:string) {
            return this.repository.delete(id);
    }
}
