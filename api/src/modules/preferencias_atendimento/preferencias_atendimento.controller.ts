import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { PreferenciasAtendimentoService } from './preferencias_atendimento.service';
import { CreatePReferenciaAtendimentoDto } from './dto';

@Controller('preferencias-atendimento')
export class PreferenciasAtendimentoController {
    constructor(public service:PreferenciasAtendimentoService) {
    }

    @Get('all')
    public findAll() {
        return this.service.findAll()
    }

    @Get(':id')
    public findById(@Param('id') id: string) {
        return this.service.findById(id)
    }

    @Put(':id')
    public change(@Body() dto:CreatePReferenciaAtendimentoDto,@Param('id') id: string) {
        return this.service.change(dto,id)
    }

    @Post()
    public insert(@Body() createDto:CreatePReferenciaAtendimentoDto) {
        return this.service.insert(createDto)
    }

    @Delete(':id')
    public delete(@Param('id') id: string) {
        return this.service.delete(id)
    }

}
