import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { CreateOrdemServicoDto } from './dto';
import { UpdateOrdemServicoDto } from './dto';
import { OrdemServicosService } from './ordem_servicos.service';

@Controller('ordem-servicos')
export class OrdemServicosController {
  constructor(private  ordemService: OrdemServicosService) {}

  @Post()
  create(@Body() createOrdemServicoDto: CreateOrdemServicoDto) {
    return this.ordemService.create(createOrdemServicoDto);
  }

  @Get()
  findAll() {
    return this.ordemService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.ordemService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateOrdemServicoDto: UpdateOrdemServicoDto) {
    return this.ordemService.update(+id, updateOrdemServicoDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.ordemService.remove(+id);
  }
}
