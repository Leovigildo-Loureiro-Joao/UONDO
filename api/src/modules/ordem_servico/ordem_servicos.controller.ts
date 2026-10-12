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
  constructor(private readonly sService: OrdemServicosService) {}

  @Post()
  create(@Body() createOrdemServicoDto: CreateOrdemServicoDto) {
    return this.sService.create(createOrdemServicoDto);
  }

  @Get()
  findAll() {
    return this.sService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.sService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateOrdemServicoDto: UpdateOrdemServicoDto) {
    return this.sService.update(+id, updateOrdemServicoDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.sService.remove(+id);
  }
}
