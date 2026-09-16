import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { CreateStatusOrdensServicoDto } from './dto';
import { StatusOrdensServicoService } from './status_ordens_servico.service';

@Controller('status-ordens-servico')
export class StatusOrdensServicoController {

    constructor(public service:StatusOrdensServicoService) {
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
    public change(@Body() dto:CreateStatusOrdensServicoDto,@Param('id') id: string) {
        return this.service.change(dto,id)
    }

    @Post()
    public insert(@Body() createDto:CreateStatusOrdensServicoDto) {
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
