import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { CreateTipoClientesDto } from './dto';
import { TiposClientesService } from './tipos_clientes.service';

@Controller('tipos-clientes')
export class TiposClientesController {
    constructor(public service:TiposClientesService) {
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
    public change(@Body() dto:CreateTipoClientesDto,@Param('id') id: string) {
        return this.service.change(dto,id)
    }

    @Post()
    public insert(@Body() createDto:CreateTipoClientesDto) {
        return this.service.insert(createDto)
    }

    @Delete(':id')
    public delete(@Param('id') id: string) {
        return this.service.delete(id)
    }

}
