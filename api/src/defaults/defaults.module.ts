import { Module } from '@nestjs/common';
import { DefaultsService } from './defaults.service';
import { PrismaModule } from 'src/prisma/prisma.module';
import { PapeisUsuarioModule } from 'src/papeis_usuario/papeis_usuario.module';
import { TiposClientesModule } from 'src/tipos_clientes/tipos_clientes.module';
import { PreferenciasAtendimentoModule } from 'src/preferencias_atendimento/preferencias_atendimento.module';
import { ChamadoEstadosModule } from 'src/chamado_estados/chamado_estados.module';
import { ChamadoPrioridadesModule } from 'src/chamado_prioridades/chamado_prioridades.module';
import { StatusOrcamentosModule } from 'src/status_orcamentos/status_orcamentos.module';
import { StatusOrdensServicoModule } from 'src/status_ordens_servico/status_ordens_servico.module';
import { CategoriasProblemaModule } from 'src/categorias_problema/categorias_problema.module';
import { TiposServicoModule } from 'src/tipos_servico/tipos_servico.module';
import { PerfilModule } from 'src/perfil/perfil.module';


@Module({
    imports:[
        PrismaModule,
        PapeisUsuarioModule,
        TiposClientesModule,
        PreferenciasAtendimentoModule,
        ChamadoEstadosModule,
        ChamadoPrioridadesModule,
        StatusOrcamentosModule,
        StatusOrdensServicoModule,
        CategoriasProblemaModule,
        PerfilModule,
        TiposServicoModule

    ],
    providers: [DefaultsService]
})
export class DefaultsModule {
     
}
