import { Module } from '@nestjs/common';
import { ChamadoPrioridadesService } from './chamado_prioridades.service';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
   imports:[
      PrismaModule
    ],
  providers: [ChamadoPrioridadesService],
   exports: [ChamadoPrioridadesService]
})
export class ChamadoPrioridadesModule {}
