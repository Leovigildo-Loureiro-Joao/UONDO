import { Body, Controller, Delete, Get, Head, Param, Patch, Post, Put, Req, UseGuards } from '@nestjs/common';
import { ChamadosService } from './chamados.service';
import { AbrtChamadoDto } from './dto';
import { ProvisoryAcessDto } from './dto/provisoryAcess.dto';
import { JWTGuards } from 'src/auth/guard';


@Controller('chamados')
export class ChamadosController {

    constructor(
        public chamadoService:ChamadosService
    ) {}

    @Post("/abrir_chamado")
    public abrirChamado(@Body() req:AbrtChamadoDto){
        return this.chamadoService.abrirChamado(req)
    }

    @Get("/call_cliente/:codigo")
    public verChamado(@Req() req){
        return this.chamadoService.getChamadoClienteView(req);
    }

    @Post("/call_cliente")
    public buscarhamado(@Body() dto:ProvisoryAcessDto){
        return this.chamadoService.authenticChamado(dto)
    }

    @UseGuards(JWTGuards)
    @Get("/all")
    public verTodos(){
         return this.chamadoService.getAllChamados()
    }

    @UseGuards(JWTGuards)
    @Get(":id")
    public verSelect(@Param("id") id){
         return this.chamadoService.getByIdChamado(id)
    }

    @Put(":id")
    public alterarChamado(){
         return"alterar chamado"
    }

    @Delete(":id")
    public deletarChamado(){
        return"deletar chamado"
    }
}
