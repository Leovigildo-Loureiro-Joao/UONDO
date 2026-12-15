import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { AtendimentosService } from './atendimentos.service';
import { CreateAtendimentoDto, UpdateAtendimentoDto } from './dto';
import { JWTGuards, TecnicoAdminGuards } from 'src/common/guard';
import { CurrentUser } from 'src/common/decorator';

@ApiTags('atendimentos')
@ApiBearerAuth('JWT_AUTH')
@UseGuards(JWTGuards, TecnicoAdminGuards)
@Controller('atendimentos')
export class AtendimentosController {
    constructor(private readonly atendimentosService: AtendimentosService) {}

    @Post()
    @ApiOperation({ summary: 'Criar atendimento (tecnico/admin)' })
    create(@Body() dto: CreateAtendimentoDto, @CurrentUser() user: any) {
        return this.atendimentosService.create(dto, user)
    }

    @Get('all')
    @ApiOperation({ summary: 'Listar atendimentos (tecnico vê os seus, admin vê todos)' })
    findAll(@CurrentUser() user: any) {
        return this.atendimentosService.findAll(user)
    }

    @Get(':id')
    @ApiOperation({ summary: 'Buscar atendimento por id' })
    findOne(@Param('id') id: string, @CurrentUser() user: any) {
        return this.atendimentosService.findOne(id, user)
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Atualizar atendimento (diagnóstico parcial)' })
    update(@Param('id') id: string, @Body() dto: UpdateAtendimentoDto, @CurrentUser() user: any) {
        return this.atendimentosService.update(id, dto, user)
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Deletar atendimento' })
    remove(@Param('id') id: string, @CurrentUser() user: any) {
        return this.atendimentosService.remove(id, user)
    }
}
