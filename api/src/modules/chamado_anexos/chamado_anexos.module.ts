import { Module } from '@nestjs/common';
import { ChamadoAnexosController } from './chamado_anexos.controller';
import { ChamadoAnexosService } from './chamado_anexos.service';
import { ChamadoAnexosRepository } from './chamado_anexos.repository';

@Module({
  controllers: [ChamadoAnexosController],
  providers: [ChamadoAnexosService, ChamadoAnexosRepository],
  exports: [ChamadoAnexosService],
})
export class ChamadoAnexosModule {}
