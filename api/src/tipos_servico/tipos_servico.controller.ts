import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { TiposServicoService } from './tipos_servico.service';
import { CreateTipoServicoDto } from './dto';

@Controller('tipos-servico')
export class TiposServicoController {
    constructor(public service:TiposServicoService) {
    }

    @Get(':co')
    public findById(@Param('id') id) {
        return this.service.findById(id)
    }

    @Put(':id')
    public change(@Body() dto:CreateTipoServicoDto,@Param('id') id) {
        return this.service.change(dto,id)
    }

    @Get('/all')
    public findAll() {
        return this.service.findAll()
    }

    @Post()
    public insert(@Body() createDto:CreateTipoServicoDto) {
        return this.service.insert(createDto)
    }

    @Delete(':id')
    public delete(@Param('id') id) {
        return this.service.delete(id)
    }

}
