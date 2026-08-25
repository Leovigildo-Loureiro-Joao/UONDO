import { Controller, Delete, Get, Patch, Post } from '@nestjs/common';
import { ChamadoEstadosService } from './chamado_estados.service';

@Controller('chamado-estados')
export class ChamadoEstadosController {

    constructor(public estadoService:ChamadoEstadosService) {
    }

    @Get(':id')
    public getChamadoEstado() {
        
    }

    @Patch(':id')
    public changeChamadoEstado() {
        
    }

    @Get('/all')
    public getChamadoEstadoAll() {
        
    }

    @Post()
    public insertChamadpEstado() {
        
    }

    @Delete(':id')
    public DeleteChamadoEstado() {
        
    }
}
