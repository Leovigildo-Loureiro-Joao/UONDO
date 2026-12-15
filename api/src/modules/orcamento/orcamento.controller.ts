import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { OrcamentoService } from 'src/modules/orcamento/orcamento.service';
import { CreateOrcamentoDto, UpdateOrcamentoDto } from './dto';
import { CurrentUser } from 'src/common/decorator';
import { JWTGuards, ManagerGuards } from 'src/common/guard';
import { OperadorGuards } from 'src/common/guard/operador.guard';

@Controller('orcamento')
export class OrcamentoController {

    constructor(
        public service:OrcamentoService
    ) {}

    
    @Post()
    @UseGuards(JWTGuards,ManagerGuards)
    create(@Body() createOrcamentoDto: CreateOrcamentoDto,@CurrentUser() user ) {
        return this.service.create(createOrcamentoDto,user);
    }

    @Patch(":id/enviar")
    @UseGuards(JWTGuards,OperadorGuards)
    enviar(@Param("id") id:string,@CurrentUser() user ) {
        return this.service.enviar(id,user);
    }

    @Get(["/all/:page&:limit", "/all/:page&:limit&:status"])
    @UseGuards(JWTGuards,ManagerGuards)
    findAll(@Param("page") page:number,@Param("limit") limit:number,@Param("status") status?:string) {
        return this.service.findAll(Number(page) || 1, Number(limit) || 20, status);
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return "I dont implement yet"
    }

    @Patch(':id')
    @UseGuards(JWTGuards,OperadorGuards)
    update(@Param('id') id: string, @Body() updateOrcamentoDto: UpdateOrcamentoDto) {
        return this.service.update(id, updateOrcamentoDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
       return "I dont implement yet"
    }

}
