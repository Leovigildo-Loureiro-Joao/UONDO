import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { ChamadosRepository } from '../chamados/chamados.repository';

@Injectable()
export class ChamadoEstadosService {

    constructor(public repository:ChamadosRepository) {
    }

    public getChamadoEstado(codigo:string) {
        this.repository.findByCodigo(codigo)
    }
 
    public changeChamadoEstado() {
        
    }

    public getChamadoEstadoAll() {
        
    }

    public insertChamadpEstado() {
        
    }

    public DeleteChamadoEstado() {
        
    }


}
