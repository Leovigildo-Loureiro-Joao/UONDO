import { Module } from '@nestjs/common';
import { StatusOrcamentosService } from './status_orcamentos.service';
import { PrismaModule } from 'src/modules/prisma/prisma.module';
import { StatusOrcamentosController } from './status_orcamentos.controller';
import { StatusOrcamentoRepository } from './status_orcamentos.repository';

@Module({
   imports:[
    PrismaModule
  ],
  exports: [StatusOrcamentosService,StatusOrcamentoRepository],
  providers: [StatusOrcamentosService,StatusOrcamentoRepository],
  controllers: [StatusOrcamentosController]
})
export class StatusOrcamentosModule {}
