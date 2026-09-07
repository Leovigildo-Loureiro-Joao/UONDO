import { Module } from '@nestjs/common';
import { TiposServicoService } from './tipos_servico.service';
import { PrismaModule } from 'src/modules/prisma/prisma.module';
import { TiposServicoRepository } from './tipos_servico.repository';
import { TiposServicoController } from './tipos_servico.controller';

@Module({
  imports:[
    PrismaModule
  ],
  exports: [TiposServicoService,TiposServicoRepository],
  providers: [TiposServicoService,TiposServicoRepository],
  controllers: [TiposServicoController]
})
export class TiposServicoModule {}
