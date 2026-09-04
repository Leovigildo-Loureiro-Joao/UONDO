import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { PerfilModule } from './perfil/perfil.module';
import { PapeisUsuarioModule } from './papeis_usuario/papeis_usuario.module';
import { TiposClientesModule } from './tipos_clientes/tipos_clientes.module';
import { DefaultsModule } from './defaults/defaults.module';
import { PreferenciasAtendimentoModule } from './preferencias_atendimento/preferencias_atendimento.module';
import { TiposServicoModule } from './tipos_servico/tipos_servico.module';
import { CategoriasProblemaModule } from './categorias_problema/categorias_problema.module';
import { StatusOrcamentosModule } from './status_orcamentos/status_orcamentos.module';
import { StatusOrdensServicoModule } from './status_ordens_servico/status_ordens_servico.module';
import { ChamadoPrioridadesModule } from './chamado_prioridades/chamado_prioridades.module';
import { ChamadoEstadosModule } from './chamado_estados/chamado_estados.module';
import { ChamadosModule } from './chamados/chamados.module';
import { ClientesModule } from './clientes/clientes.module';
import { ChamadoHistoricoModule } from './chamado_historico/chamado_historico.module';
import { OrcamentoModule } from './orcamento/orcamento.module';
import { SeccaoModule } from './seccao/seccao.module';
import { AuditLogsModule } from './audit_logs/audit_logs.module';
import { AtendimentosModule } from './atendimentos/atendimentos.module';
import { ChamadoAnexosModule } from './chamado_anexos/chamado_anexos.module';
import { SupabaseModule } from './supabase/supabase.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    AuthModule,
    PerfilModule,
    PrismaModule,
    PapeisUsuarioModule,
    TiposClientesModule,
    DefaultsModule,
    PreferenciasAtendimentoModule,
    TiposServicoModule,
    CategoriasProblemaModule,
    StatusOrcamentosModule,
    StatusOrdensServicoModule,
    ChamadoPrioridadesModule,
    ChamadoEstadosModule,
    ChamadosModule,
    ClientesModule,
    ChamadoHistoricoModule,
    OrcamentoModule,
    SeccaoModule,
    AuditLogsModule,
    AtendimentosModule,
    ChamadoAnexosModule,
    SupabaseModule
]
})
export class AppModule {}
