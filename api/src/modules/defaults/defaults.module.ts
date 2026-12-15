import { Module } from '@nestjs/common';
import { DefaultsService } from './defaults.service';
import { PrismaModule } from 'src/modules/prisma/prisma.module';
import { PapeisUsuarioModule } from 'src/modules/papeis_usuario/papeis_usuario.module';
import { TiposClientesModule } from 'src/modules/tipos_clientes/tipos_clientes.module';
import { PreferenciasAtendimentoModule } from 'src/modules/preferencias_atendimento/preferencias_atendimento.module';
import { ChamadoEstadosModule } from 'src/modules/chamado_estados/chamado_estados.module';
import { ChamadoPrioridadesModule } from 'src/modules/chamado_prioridades/chamado_prioridades.module';
import { StatusOrcamentosModule } from 'src/modules/status_orcamentos/status_orcamentos.module';
import { StatusOrdensServicoModule } from 'src/modules/status_ordens_servico/status_ordens_servico.module';
import { CategoriasProblemaModule } from 'src/modules/categorias_problema/categorias_problema.module';
import { TiposServicoModule } from 'src/modules/tipos_servico/tipos_servico.module';
import { PerfilModule } from 'src/modules/perfil/perfil.module';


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
