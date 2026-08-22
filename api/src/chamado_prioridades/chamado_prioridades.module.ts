import { Module } from '@nestjs/common';
import { ChamadoPrioridadesService } from './chamado_prioridades.service';
import { PrismaModule } from 'src/prisma/prisma.module';
import { ChamadoPrioridadesRepository } from './chamado_prioridades.repository';

@Module({
   imports:[
      PrismaModule
    ],
  providers: [ChamadoPrioridadesService,ChamadoPrioridadesRepository],
   exports: [ChamadoPrioridadesService,ChamadoPrioridadesRepository]
})
export class ChamadoPrioridadesModule {}
