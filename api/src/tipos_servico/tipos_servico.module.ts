import { Module } from '@nestjs/common';
import { TiposServicoService } from './tipos_servico.service';
import { PrismaModule } from 'src/prisma/prisma.module';
import { TiposServicoPersistence } from './tipos_servico.persistence';

@Module({
  imports:[
    PrismaModule
  ],
  exports: [TiposServicoService,TiposServicoPersistence],
  providers: [TiposServicoService,TiposServicoPersistence]
})
export class TiposServicoModule {}
