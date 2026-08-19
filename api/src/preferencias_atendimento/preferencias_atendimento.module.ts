import { Module } from '@nestjs/common';
import { PreferenciasAtendimentoService } from './preferencias_atendimento.service';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports:[
    PrismaModule
  ],
  exports: [PreferenciasAtendimentoService],
  providers: [PreferenciasAtendimentoService]
})
export class PreferenciasAtendimentoModule {}
