import { Body, Controller, Delete, Get, Param, Patch, Post, Put } from '@nestjs/common';
import { ChamadoEstadosService } from './chamado_estados.service';
import * as models from 'generated/prisma/models';
import { ChamadoEstadoCreateDto } from './dto/ChamdoEstadoCreate.dto';

@Controller('chamado-estados')
export class ChamadoEstadosController {

    constructor(public estadoService:ChamadoEstadosService) {
    }

    @Get(':co')
    public getChamadoEstado(@Param('id') id) {
       return this.estadoService.getChamadoEstado(id)
    }

    @Put(':id')
    public changeChamadoEstado(@Body() dto:ChamadoEstadoCreateDto,@Param('id') id) {
        return this.estadoService.changeChamadoEstado(dto,id)
    }

    @Get('/all')
    public getChamadoEstadoAll() {
         return this.estadoService.getChamadoEstadoAll()
    }

    @Post()
    public insertChamadpEstado(@Body() createDto:ChamadoEstadoCreateDto) {
        return this.estadoService.insertChamadpEstado(createDto)
    }

    @Delete(':id')
    public DeleteChamadoEstado(@Param('id') id) {
        return this.estadoService.DeleteChamadoEstado(id)
    }
}
