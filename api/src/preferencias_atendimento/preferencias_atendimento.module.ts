import { Module } from '@nestjs/common';
import { PreferenciasAtendimentoService } from './preferencias_atendimento.service';
import { PrismaModule } from 'src/prisma/prisma.module';
import { PreferenciasAtendimentoRepository } from './preferencias_atendimento.repository';

@Module({
  imports:[
    PrismaModule
  ],
  exports: [PreferenciasAtendimentoService,PreferenciasAtendimentoRepository],
  providers: [PreferenciasAtendimentoService,PreferenciasAtendimentoRepository]
})
export class PreferenciasAtendimentoModule {}
