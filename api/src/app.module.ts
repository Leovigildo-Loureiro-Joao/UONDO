import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './modules/prisma/prisma.module';
import { AuthModule } from './modules/auth/auth.module';
import { PerfilModule } from './modules/perfil/perfil.module';
import { PapeisUsuarioModule } from './modules/papeis_usuario/papeis_usuario.module';
import { TiposClientesModule } from './modules/tipos_clientes/tipos_clientes.module';
import { DefaultsModule } from './modules/defaults/defaults.module';
import { PreferenciasAtendimentoModule } from './modules/preferencias_atendimento/preferencias_atendimento.module';
import { TiposServicoModule } from './modules/tipos_servico/tipos_servico.module';
import { CategoriasProblemaModule } from './modules/categorias_problema/categorias_problema.module';
import { StatusOrcamentosModule } from './modules/status_orcamentos/status_orcamentos.module';
import { StatusOrdensServicoModule } from './modules/status_ordens_servico/status_ordens_servico.module';
import { ChamadoPrioridadesModule } from './modules/chamado_prioridades/chamado_prioridades.module';
import { ChamadoEstadosModule } from './modules/chamado_estados/chamado_estados.module';
import { ChamadosModule } from './modules/chamados/chamados.module';
import { ClientesModule } from './modules/clientes/clientes.module';
import { ChamadoHistoricoModule } from './modules/chamado_historico/chamado_historico.module';
import { OrcamentoModule } from './modules/orcamento/orcamento.module';
import { SeccaoModule } from './modules/seccao/seccao.module';
import { AuditLogsModule } from './modules/audit_logs/audit_logs.module';
import { AtendimentosModule } from './modules/atendimentos/atendimentos.module';
import { ChamadoAnexosModule } from './modules/chamado_anexos/chamado_anexos.module';
import { SupabaseModule } from './modules/supabase/supabase.module';
import { CategoriaProblemaController } from './modules/categorias_problema/categoria_problema.controller';
import { OrdemServicoModule } from './modules/ordem_servico/ordem_servicos.module';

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
    OrdemServicoModule,
    SeccaoModule,
    AuditLogsModule,
    AtendimentosModule,
    ChamadoAnexosModule,
    SupabaseModule
]
})
export class AppModule {}
