import { Module } from '@nestjs/common';
import { ChamadosService } from './chamados.service';
import { ChamadosController } from './chamados.controller';
import { PrismaModule } from 'src/modules/prisma/prisma.module';
import { ClientesModule } from 'src/modules/clientes/clientes.module';
import { ChamadoEstadosModule } from 'src/modules/chamado_estados/chamado_estados.module';
import { ChamadoPrioridadesModule } from 'src/modules/chamado_prioridades/chamado_prioridades.module';
import { PerfilModule } from 'src/modules/perfil/perfil.module';
import { PapeisUsuarioModule } from 'src/modules/papeis_usuario/papeis_usuario.module';
import { JwtModule } from '@nestjs/jwt';
import { CategoriasProblemaModule } from 'src/modules/categorias_problema/categorias_problema.module';
import { TiposClientesModule } from 'src/modules/tipos_clientes/tipos_clientes.module';
import { PreferenciasAtendimentoModule } from 'src/modules/preferencias_atendimento/preferencias_atendimento.module';
import { TiposServicoModule } from 'src/modules/tipos_servico/tipos_servico.module';
import { OrcamentoModule } from 'src/modules/orcamento/orcamento.module';
import { ChamadoMapper } from './chamados.mapper';
import { ChamadosSecurity } from './chamados.security';
import { ChamadosRepository } from './chamados.repository';
import { SeccaoModule } from 'src/modules/seccao/seccao.module';
import { SupabaseModule } from '../supabase/supabase.module';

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
    SupabaseModule,
    TiposClientesModule,
    TiposServicoModule,
    PapeisUsuarioModule,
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
    ChamadosRepository
  ],
  
  controllers: [ChamadosController]
})
export class ChamadosModule {}
