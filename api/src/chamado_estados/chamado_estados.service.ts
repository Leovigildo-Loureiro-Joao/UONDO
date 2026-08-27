import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { ChamadoEstadosRepository } from './chamado_estados.repository';
import { ChamadoEstadoCreateDto } from './dto/ChamdoEstadoCreate.dto';

@Injectable()
export class ChamadoEstadosService {

    constructor(public repository:ChamadoEstadosRepository) {
    }

    public getChamadoEstado(codigo:string) {
        return this.repository.findByComplet(codigo)
    }
 
    public changeChamadoEstado(estado:ChamadoEstadoCreateDto,codigo:string) {
        return this.repository.changeChamadoEstado(estado,codigo)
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


}
