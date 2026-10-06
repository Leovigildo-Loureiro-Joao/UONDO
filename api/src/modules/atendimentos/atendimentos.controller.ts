import { Body, Controller, Delete, Get, Headers, Param, Post, Put, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { AtendimentosService } from './atendimentos.service';
import { CreateAtendimentoDto, UpdateAtendimentoDto } from './dto';
import { JWTGuards } from 'src/common/guard';

@ApiTags('atendimentos')
@ApiBearerAuth('JWT_AUTH')
@Controller('atendimentos')
export class AtendimentosController {
    constructor(private readonly atendimentosService: AtendimentosService) {}

    @Post()
    @ApiOperation({ summary: 'Criar atendimento' })
    create(@Body() dto: CreateAtendimentoDto, @Headers('authorization') auth: string) {
        return this.atendimentosService.create(dto, auth)
    }

    @Get('all')
    @ApiOperation({ summary: 'Listar atendimentos' })
    findAll(@Headers('authorization') auth: string) {
        return this.atendimentosService.findAll(auth)
    }

    @Get(':id')
    @ApiOperation({ summary: 'Buscar atendimento por id' })
    findOne(@Param('id') id: string, @Headers('authorization') auth: string) {
        return this.atendimentosService.findOne(id, auth)
    }

    @Put(':id')
    @ApiOperation({ summary: 'Atualizar atendimento' })
    update(@Param('id') id: string, @Body() dto: UpdateAtendimentoDto, @Headers('authorization') auth: string) {
        return this.atendimentosService.update(id, dto, auth)
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Deletar atendimento' })
    remove(@Param('id') id: string, @Headers('authorization') auth: string) {
        return this.atendimentosService.remove(id, auth)
    }
}
