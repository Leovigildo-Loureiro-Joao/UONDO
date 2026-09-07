import { Module } from '@nestjs/common';
import { StatusOrdensServicoService } from './status_ordens_servico.service';
import { PrismaModule } from 'src/modules/prisma/prisma.module';
import { StatusOrdensServicoController } from './status_ordens_servico.controller';
import { StatusOrdensServicoRepository } from './status_ordens_servico.repository';

@Module({
   imports:[
      PrismaModule
    ],
  providers: [StatusOrdensServicoService,StatusOrdensServicoRepository],
  exports: [StatusOrdensServicoService,StatusOrdensServicoRepository],
  controllers: [StatusOrdensServicoController]
})
export class StatusOrdensServicoModule {}
