import { Module } from '@nestjs/common';
import { ChamadoEstadosService } from './chamado_estados.service';
import { PrismaModule } from 'src/prisma/prisma.module';
import { ChamadoEstadosRepository } from './chamado_estados.repository';

@Module({
   imports:[
      PrismaModule
    ],
    providers: [ChamadoEstadosService,ChamadoEstadosRepository],
    exports:[
      ChamadoEstadosService,ChamadoEstadosRepository
    ]
})
export class ChamadoEstadosModule {
  
}
