import { Module } from '@nestjs/common';
import { ChamadoEstadosService } from './chamado_estados.service';
import { PrismaModule } from 'src/prisma/prisma.module';
import { ChamadoEstadosPersistence } from './chamado_estados.persistence';

@Module({
   imports:[
      PrismaModule
    ],
    providers: [ChamadoEstadosService,ChamadoEstadosPersistence],
    exports:[
      ChamadoEstadosService,ChamadoEstadosPersistence
    ]
})
export class ChamadoEstadosModule {
  
}
