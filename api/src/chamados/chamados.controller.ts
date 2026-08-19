import { Body, Controller, Delete, Get, Patch, Post, Put } from '@nestjs/common';
import { ChamadosService } from './chamados.service';
import { AbrtChamadoDto } from './dto';

@Controller('chamados')
export class ChamadosController {

    constructor(
        public chamadoService:ChamadosService
    ) {}

    @Post("/abrir_chamado")
    public abrirChamado(@Body() req:AbrtChamadoDto){
        return this.chamadoService.abrirChamado(req)
    }

    @Get("/ver_chamado/${id}")
    public verChamado(){
        return "ver chamado"
    }

    @Get("/ver_todos")
    public verTodos(){
        return"ver todos"
    }

    @Put("/alterar_chamado/${id}")
    public alterarChamado(){
         return"alterar chamado"
    }

    @Delete("/deletar_chamado/${id}")
    public deletarChamado(){
        return"deletar chamado"
    }
}
