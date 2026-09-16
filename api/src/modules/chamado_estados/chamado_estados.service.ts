import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { ChamadoEstadosRepository } from './chamado_estados.repository';
import { ChamadoEstadoCreateDto } from './dto/ChamdoEstadoCreate.dto';

@Injectable()
export class ChamadoEstadosService {

    constructor(public repository:ChamadoEstadosRepository) {
    }

    public getChamadoEstado(id:string) {
        return this.repository.findByComplet(id)
    }
 
    public changeChamadoEstado(estado:ChamadoEstadoCreateDto,id:string) {
        return this.repository.changeChamadoEstado(estado,id)
    }

    public getChamadoEstadoAll() {
        return this.repository.findAll();
    }

    public insertChamadpEstado(estado:ChamadoEstadoCreateDto) {
        return this.repository.createChamadoEstado(estado)
    }

    public DeleteChamadoEstado(id:string) {
         return this.repository.delete(id);
    }

    public findAllDef() {
        return this.repository.findAllDef();
    }


}
