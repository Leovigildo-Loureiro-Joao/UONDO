import { Module } from '@nestjs/common';
import { ChamadoHistoricoController } from './chamado_historico.controller';
import { ChamadoHistoricoService } from './chamado_historico.service';

@Module({
  controllers: [ChamadoHistoricoController],
  providers: [ChamadoHistoricoService]
})
export class ChamadoHistoricoModule {}
