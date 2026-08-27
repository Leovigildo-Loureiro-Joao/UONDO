import { Body, Controller, Delete, Get, Patch, Post } from '@nestjs/common';
import { ChamadoEstadosService } from './chamado_estados.service';
import * as models from 'generated/prisma/models';
import { ChamadoEstadoCreateDto } from './dto/ChamdoEstadoCreate.dto';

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
    public insertChamadpEstado(@Body() createDto:ChamadoEstadoCreateDto) {
        return this.estadoService.insertChamadpEstado(createDto)
    }

    @Delete(':id')
    public DeleteChamadoEstado() {
        
    }
}
