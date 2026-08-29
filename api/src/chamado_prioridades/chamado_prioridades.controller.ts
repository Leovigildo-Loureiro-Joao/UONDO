import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { ChamadoPrioridadesService } from './chamado_prioridades.service';
import { CreateChamadoPrioridadeDto } from './dto';

@Controller('chamado-prioridades')
export class ChamadoPrioridadesController {

    constructor(public service:ChamadoPrioridadesService) {
    }

    @Get(':co')
    public findById(@Param('id') id) {
        return this.service.findById(id)
    }

    @Put(':id')
    public change(@Body() dto:CreateChamadoPrioridadeDto,@Param('id') id) {
        return this.service.change(dto,id)
    }

    @Get('/all')
    public findAll() {
        return this.service.findAll()
    }

    @Post()
    public insert(@Body() createDto:CreateChamadoPrioridadeDto) {
        return this.service.insert(createDto)
    }

    @Delete(':id')
    public delete(@Param('id') id) {
        return this.service.delete(id)
    }

}
