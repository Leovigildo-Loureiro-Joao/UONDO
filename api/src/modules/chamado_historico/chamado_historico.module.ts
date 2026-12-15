import { Module } from '@nestjs/common';
import { ChamadoHistoricoController } from './chamado_historico.controller';
import { ChamadoHistoricoService } from './chamado_historico.service';
import { ChamadoHistoricoRepository } from './chamado_historico.repository';
import { PrismaModule } from 'src/modules/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [ChamadoHistoricoController],
  providers: [ChamadoHistoricoService, ChamadoHistoricoRepository],
  exports: [ChamadoHistoricoService, ChamadoHistoricoRepository]
})
export class ChamadoHistoricoModule {}
