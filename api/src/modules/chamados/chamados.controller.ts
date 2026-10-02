import { Body, Controller, Delete, Get, Headers, Param, Patch, Post, Put, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiCreatedResponse } from '@nestjs/swagger';
import { ChamadosService } from './chamados.service';
import { AbrirChamadoDto, TriarChamadoDto, UpdateChamadoDto } from './dto';
import { ProvisoryAcessDto } from './dto/provisoryAcess.dto';
import { ProvisoryAcessViewDto } from './dto/provisoryAcessView.dto';
import { JWTGuards } from 'src/common/guard';


@ApiTags('chamados')
@Controller('chamados')
export class ChamadosController {

    constructor(
        public chamadoService:ChamadosService
    ) {}

    @Post("abrir_chamado")
    @ApiOperation({ summary: 'Abrir chamado (público)' })
    @ApiCreatedResponse({ description: 'Chamado criado' })
    public abrirChamado(@Body() req:AbrirChamadoDto){
        return this.chamadoService.abrirChamado(req)
    }

    @Post("call_cliente/view")
    @ApiOperation({ summary: 'Ver chamado do cliente (token provisório)', description: 'Antes usava @Req() genérico; agora @Body + @Headers tipados. Envie Authorization: Bearer <provisorio>' })
    @ApiBearerAuth('PROVISORY_AUTH')
    public verChamado(@Body() dto: ProvisoryAcessViewDto, @Headers('authorization') auth: string){
        return this.chamadoService.getChamadoClienteView(dto, auth);
    }

    @Get("call_cliente")
    @ApiOperation({ summary: '[DEPRECATED] compat', deprecated: true })
    @ApiBearerAuth('PROVISORY_AUTH')
    public verChamadoLegacy(@Body() dto: ProvisoryAcessViewDto, @Headers('authorization') auth: string){
        return this.chamadoService.getChamadoClienteView(dto, auth);
    }

    @Post("call_cliente/auth")
    @ApiOperation({ summary: 'Autenticar cliente no chamado (gera novo token provisório, sem refresh)' })
    public buscarChamadoAuth(@Body() dto: ProvisoryAcessDto){
        return this.chamadoService.authenticChamado(dto)
    }

    @Post("listar-por-email")
    @ApiOperation({ summary: 'Listar chamados por email (lead sem conta) - público, retorna 20 últimos' })
    public listarPorEmail(@Body() dto: { email: string }){
        return this.chamadoService.listByEmail(dto.email)
    }


    @Post("call_cliente")
    @ApiOperation({ summary: '[DEPRECATED] compat auth', deprecated: true })
    public buscarhamado(@Body() dto: ProvisoryAcessDto){
        return this.chamadoService.authenticChamado(dto)
    }

    @UseGuards(JWTGuards)
    @Get("meus")
    @ApiBearerAuth('JWT_AUTH')
    @ApiOperation({ summary: 'Listar meus chamados (cliente autenticado via Google/JWT) - seguro, não no modal' })
    public listarMeus(@Headers('authorization') auth: string){
         return this.chamadoService.listMeus(auth)
    }

    @UseGuards(JWTGuards)
    @Get("all/:page&:limit")
    @ApiBearerAuth('JWT_AUTH')
    @ApiOperation({ summary: 'Listar todos chamados (operador/admin)' })
    public verTodos(@Headers('authorization') auth: string,@Param("page") page:number,@Param("limit") limit:number){
         return this.chamadoService.getAllChamados(page,limit,auth)
    }

    @UseGuards(JWTGuards)
    @Put(":id/triar")
    @ApiBearerAuth('JWT_AUTH')
    @ApiOperation({ summary: 'Triar chamado' })
    public triarChamado(@Param("id") id: string,@Body() triarCh:Omit<TriarChamadoDto,'triadoPor'>,@Headers('authorization') auth: string){
        return this.chamadoService.triarChamadoById(id,triarCh,auth)
    }

    @UseGuards(JWTGuards)
    @Patch(":id")
    @ApiBearerAuth('JWT_AUTH')
    @ApiOperation({ summary: 'Atualizar chamado' })
    public alterarChamado(@Param("id") id: string, @Body() dto: UpdateChamadoDto, @Headers('authorization') auth: string){
         return this.chamadoService.updateChamado(id, dto, auth)
    }

    @UseGuards(JWTGuards)
    @Delete(":id")
    @ApiBearerAuth('JWT_AUTH')
    @ApiOperation({ summary: 'Deletar chamado' })
    public deletarChamado(@Param("id") id: string, @Headers('authorization') auth: string){
        return this.chamadoService.deleteChamado(id, auth)
    }

    @UseGuards(JWTGuards)
    @Get(":id")
    @ApiBearerAuth('JWT_AUTH')
    @ApiOperation({ summary: 'Buscar chamado por id' })
    public verSelect(@Param("id") id: string){
         return this.chamadoService.getByIdChamado(id)
    }
}
