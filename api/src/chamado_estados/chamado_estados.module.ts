import { Module } from '@nestjs/common';
import { ChamadoEstadosService } from './chamado_estados.service';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
   imports:[
      PrismaModule
    ],
    providers: [ChamadoEstadosService],
    exports:[
      ChamadoEstadosService
    ]
})
export class ChamadoEstadosModule {
  
}
