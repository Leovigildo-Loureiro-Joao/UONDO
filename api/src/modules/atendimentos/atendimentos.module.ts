import { Module } from '@nestjs/common';
import { AtendimentosController } from './atendimentos.controller';
import { AtendimentosService } from './atendimentos.service';
import { AtendimentosRepository } from './atendimentos.repository';
import { PrismaModule } from 'src/modules/prisma/prisma.module';
import { AtendimentoMapper } from './atendimento.mapper';

@Module({
  imports: [PrismaModule],
  controllers: [AtendimentosController],
  providers: [AtendimentosService, AtendimentosRepository,AtendimentoMapper],
  exports: [AtendimentosService, AtendimentosRepository]
})
export class AtendimentosModule {}
