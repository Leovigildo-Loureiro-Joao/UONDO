import { Module } from '@nestjs/common';
import { ChamadoPrioridadesService } from './chamado_prioridades.service';
import { PrismaModule } from 'src/prisma/prisma.module';
import { ChamadoPrioridadesPersistence } from './chamado_prioridades.persistence';

@Module({
   imports:[
      PrismaModule
    ],
  providers: [ChamadoPrioridadesService,ChamadoPrioridadesPersistence],
   exports: [ChamadoPrioridadesService,ChamadoPrioridadesPersistence]
})
export class ChamadoPrioridadesModule {}
