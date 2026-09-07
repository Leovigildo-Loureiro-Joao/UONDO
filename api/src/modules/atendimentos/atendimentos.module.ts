import { Module } from '@nestjs/common';
import { AtendimentosController } from './atendimentos.controller';
import { AtendimentosService } from './atendimentos.service';
import { AtendimentosRepository } from './atendimentos.repository';
import { PrismaModule } from 'src/modules/prisma/prisma.module';
import { SeccaoModule } from 'src/modules/seccao/seccao.module';
import { PerfilModule } from 'src/modules/perfil/perfil.module';
import { AtendimentoMapper } from './atendimento.mapper';

@Module({
  imports: [PrismaModule,SeccaoModule,PerfilModule],
  controllers: [AtendimentosController],
  providers: [AtendimentosService, AtendimentosRepository,AtendimentoMapper],
  exports: [AtendimentosService, AtendimentosRepository]
})
export class AtendimentosModule {}
