import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { ChamadoPrioridadesService } from './chamado_prioridades.service';
import { CreateChamadoPrioridadeDto } from './dto';

@Controller('chamado-prioridades')
export class ChamadoPrioridadesController {

    constructor(public service:ChamadoPrioridadesService) {
    }

    @Get('all')
    public findAll() {
        return this.service.findAll()
    }

    @Get('find/:id')
    public findById(@Param('id') id: string) {
        return this.service.findById(id)
    }

    @Put(':id')
    public change(@Body() dto:CreateChamadoPrioridadeDto,@Param('id') id: string) {
        return this.service.change(dto,id)
    }

    @Post()
    public insert(@Body() createDto:CreateChamadoPrioridadeDto) {
        return this.service.insert(createDto)
    }

    @Delete(':id')
    public delete(@Param('id') id: string) {
        return this.service.delete(id)
    }

    @Get('default/')
    public findaLLDef() {
        return this.service.findAllDef()
    }

}
