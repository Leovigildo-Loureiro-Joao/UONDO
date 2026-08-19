import { Module } from '@nestjs/common';
import { StatusOrcamentosService } from './status_orcamentos.service';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
   imports:[
    PrismaModule
  ],
  exports: [StatusOrcamentosService],
  providers: [StatusOrcamentosService]
})
export class StatusOrcamentosModule {}
