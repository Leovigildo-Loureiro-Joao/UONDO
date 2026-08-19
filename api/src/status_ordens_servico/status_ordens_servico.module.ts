import { Module } from '@nestjs/common';
import { StatusOrdensServicoService } from './status_ordens_servico.service';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
   imports:[
      PrismaModule
    ],
  providers: [StatusOrdensServicoService],
  exports: [StatusOrdensServicoService]
})
export class StatusOrdensServicoModule {}
