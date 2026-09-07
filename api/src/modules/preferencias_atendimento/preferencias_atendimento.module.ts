import { Module } from '@nestjs/common';
import { PreferenciasAtendimentoService } from './preferencias_atendimento.service';
import { PrismaModule } from 'src/modules/prisma/prisma.module';
import { PreferenciasAtendimentoRepository } from './preferencias_atendimento.repository';
import { PreferenciasAtendimentoController } from './preferencias_atendimento.controller';

@Module({
  imports:[
    PrismaModule
  ],
  exports: [PreferenciasAtendimentoService,PreferenciasAtendimentoRepository],
  providers: [PreferenciasAtendimentoService,PreferenciasAtendimentoRepository],
  controllers: [PreferenciasAtendimentoController]
})
export class PreferenciasAtendimentoModule {}
