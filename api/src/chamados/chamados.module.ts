import { Module } from '@nestjs/common';
import { ChamadosService } from './chamados.service';
import { ChamadosController } from './chamados.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { ClientesModule } from 'src/clientes/clientes.module';
import { ChamadoEstadosModule } from 'src/chamado_estados/chamado_estados.module';
import { ChamadoPrioridadesModule } from 'src/chamado_prioridades/chamado_prioridades.module';
import { PerfilModule } from 'src/perfil/perfil.module';
import { PapeisUsuarioModule } from 'src/papeis_usuario/papeis_usuario.module';
import { JwtModule } from '@nestjs/jwt';
import { CategoriasProblemaModule } from 'src/categorias_problema/categorias_problema.module';
import { TiposClientesModule } from 'src/tipos_clientes/tipos_clientes.module';
import { PreferenciasAtendimentoModule } from 'src/preferencias_atendimento/preferencias_atendimento.module';
import { TiposServicoModule } from 'src/tipos_servico/tipos_servico.module';
import { OrcamentoModule } from 'src/orcamento/orcamento.module';
import { ChamadoMapper } from './chamados.mapper';
import { ChamadosSecurity } from './chamados.security';
import { ChamadosRepository } from './chamados.repository';
import { SeccaoModule } from 'src/seccao/seccao.module';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports:[
    PrismaModule,
    ClientesModule,
    CategoriasProblemaModule,
    ChamadoEstadosModule,
    ChamadoPrioridadesModule,
    PreferenciasAtendimentoModule,
    PerfilModule,
    SeccaoModule,
    TiposClientesModule,
    TiposServicoModule,
    PapeisUsuarioModule,
    OrcamentoModule,
    JwtModule.register({}),
  ],
  providers: [
    ChamadosService,
    ChamadoMapper,
    ChamadosSecurity,
    ChamadosRepository
  ],
  exports:[
    ChamadosSecurity,
  ],
  
  controllers: [ChamadosController]
})
export class ChamadosModule {}
