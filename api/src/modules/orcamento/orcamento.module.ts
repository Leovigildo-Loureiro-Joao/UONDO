import { Module } from '@nestjs/common';
import { OrcamentoController } from './orcamento.controller';
import { OrcamentoService } from './orcamento.service';
import { OrcamentoRepository } from './orcamento.repository';
import { PrismaModule } from 'src/modules/prisma/prisma.module';
import { ChamadosModule } from '../chamados/chamados.module';

@Module({
  imports: [PrismaModule,ChamadosModule],
  controllers: [OrcamentoController],
  providers: [OrcamentoService, OrcamentoRepository],
  exports: [OrcamentoService,OrcamentoRepository]
})
export class OrcamentoModule {}
