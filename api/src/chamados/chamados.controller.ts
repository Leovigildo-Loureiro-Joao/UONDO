import { Body, Controller, Delete, Get, Head, Headers, Param, Patch, Post, Put, Req, UseGuards } from '@nestjs/common';
import { ChamadosService } from './chamados.service';
import { AbrirChamadoDto, TriarChamadoDto } from './dto';
import { ProvisoryAcessDto } from './dto/provisoryAcess.dto';
import { JWTGuards } from 'src/auth/guard';


@Controller('chamados')
export class ChamadosController {

    constructor(
        public chamadoService:ChamadosService
    ) {}

    @Post("/abrir_chamado")
    public abrirChamado(@Body() req:AbrirChamadoDto){
        return this.chamadoService.abrirChamado(req)
    }

    @Get("/call_cliente")
    public verChamado(@Req() req){
        return this.chamadoService.getChamadoClienteView(req);
    }

    @Post("/call_cliente")
    public buscarhamado(@Req() req){
        return this.chamadoService.authenticChamado(req)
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

    @UseGuards(JWTGuards)
    @Put(":id/triar")
    public triarChamado(@Param("id") id,@Body() triarCh:Omit<TriarChamadoDto,'triadoPor'>,@Headers('authorization') auth){
        return this.chamadoService.triarChamadoById(id,triarCh,auth)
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
