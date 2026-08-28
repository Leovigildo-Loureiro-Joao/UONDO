import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { CreateStatusOrdensServicoDto } from './dto';
import { StatusOrdensServicoService } from './status_ordens_servico.service';

@Controller('status-ordens-servico')
export class StatusOrdensServicoController {

    constructor(public service:StatusOrdensServicoService) {
    }

    @Get(':co')
    public findById(@Param('id') id) {
        return this.service.findById(id)
    }

    @Put(':id')
    public change(@Body() dto:CreateStatusOrdensServicoDto,@Param('id') id) {
        return this.service.change(dto,id)
    }

    @Get('/all')
    public findAll() {
        return this.service.findAll()
    }

    @Post()
    public insert(@Body() createDto:CreateStatusOrdensServicoDto) {
        return this.service.insert(createDto)
    }

    @Delete(':id')
    public delete(@Param('id') id) {
        return this.service.delete(id)
    }

}
