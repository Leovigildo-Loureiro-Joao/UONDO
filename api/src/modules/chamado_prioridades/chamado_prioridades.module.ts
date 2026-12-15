import { Module } from '@nestjs/common';
import { ChamadoPrioridadesService } from './chamado_prioridades.service';
import { PrismaModule } from 'src/modules/prisma/prisma.module';
import { ChamadoPrioridadesRepository } from './chamado_prioridades.repository';
import { ChamadoPrioridadesController } from './chamado_prioridades.controller';

@Module({
   imports:[
      PrismaModule
    ],
  providers: [ChamadoPrioridadesService,ChamadoPrioridadesRepository],
   exports: [ChamadoPrioridadesService,ChamadoPrioridadesRepository],
   controllers: [ChamadoPrioridadesController]
})
export class ChamadoPrioridadesModule {}
