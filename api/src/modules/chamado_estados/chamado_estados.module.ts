import { Module } from '@nestjs/common';
import { ChamadoEstadosService } from './chamado_estados.service';
import { PrismaModule } from 'src/modules/prisma/prisma.module';
import { ChamadoEstadosRepository } from './chamado_estados.repository';
import { ChamadoEstadosController } from './chamado_estados.controller';

@Module({
   imports:[
      PrismaModule
    ],
    providers: [ChamadoEstadosService,ChamadoEstadosRepository],
    exports:[
      ChamadoEstadosService,ChamadoEstadosRepository
    ],
    controllers: [ChamadoEstadosController]
})
export class ChamadoEstadosModule {
  
}
