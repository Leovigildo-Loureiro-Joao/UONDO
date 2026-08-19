import { Module } from '@nestjs/common';
import { TiposServicoService } from './tipos_servico.service';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports:[
    PrismaModule
  ],
  exports: [TiposServicoService],
  providers: [TiposServicoService]
})
export class TiposServicoModule {}
