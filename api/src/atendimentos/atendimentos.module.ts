import { Module } from '@nestjs/common';
import { AtendimentosController } from './atendimentos.controller';
import { AtendimentosService } from './atendimentos.service';
import { AtendimentosRepository } from './atendimentos.repository';
import { PrismaModule } from 'src/prisma/prisma.module';
import { SeccaoModule } from 'src/seccao/seccao.module';
import { PerfilModule } from 'src/perfil/perfil.module';
import { AtendimentoMapper } from './atendimento.mapper';

@Module({
  imports: [PrismaModule,SeccaoModule,PerfilModule],
  controllers: [AtendimentosController],
  providers: [AtendimentosService, AtendimentosRepository,AtendimentoMapper],
  exports: [AtendimentosService, AtendimentosRepository]
})
export class AtendimentosModule {}
