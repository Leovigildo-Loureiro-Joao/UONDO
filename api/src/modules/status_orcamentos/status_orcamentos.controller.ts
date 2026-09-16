import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { CreateStatusOrcamentoDto } from './dto';
import { StatusOrcamentosService } from './status_orcamentos.service';

@Controller('status-orcamentos')
export class StatusOrcamentosController {
    constructor(public service:StatusOrcamentosService) {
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
    public change(@Body() dto:CreateStatusOrcamentoDto,@Param('id') id: string) {
        return this.service.change(dto,id)
    }

    @Post()
    public insert(@Body() createDto:CreateStatusOrcamentoDto) {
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
