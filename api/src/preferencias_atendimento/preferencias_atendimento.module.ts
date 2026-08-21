import { Module } from '@nestjs/common';
import { PreferenciasAtendimentoService } from './preferencias_atendimento.service';
import { PrismaModule } from 'src/prisma/prisma.module';
import { PreferenciasAtendimentoPersistence } from './preferencias_atendimento.persistence';

@Module({
  imports:[
    PrismaModule
  ],
  exports: [PreferenciasAtendimentoService,PreferenciasAtendimentoPersistence],
  providers: [PreferenciasAtendimentoService,PreferenciasAtendimentoPersistence]
})
export class PreferenciasAtendimentoModule {}
