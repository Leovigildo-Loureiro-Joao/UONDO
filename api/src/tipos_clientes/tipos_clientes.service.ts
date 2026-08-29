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

    public findAll() {
        return this.repository.findAll();
    }

    public insert(estado:CreateTipoClientesDto) {
        return this.repository.create(estado)
    }

    public delete(id:string) {
            return this.repository.delete(id);
    }
}
