import { Injectable } from '@nestjs/common';
import { CategoriasProblemaPersistence } from 'src/categorias_problema/categorias_problema.persistence';
import { ChamadoEstadosPersistence } from 'src/chamado_estados/chamado_estados.persistence';
import { ChamadoPrioridadesPersistence } from 'src/chamado_prioridades/chamado_prioridades.persistence';
import { PapeisUsuarioService } from 'src/papeis_usuario/papeis_usuario.service';
import { PreferenciasAtendimentoPersistence } from 'src/preferencias_atendimento/preferencias_atendimento.persistence';
import { StatusOrcamentosService } from 'src/status_orcamentos/status_orcamentos.service';
import { StatusOrdensServicoService } from 'src/status_ordens_servico/status_ordens_servico.service';
import { TiposClientesService } from 'src/tipos_clientes/tipos_clientes.service';
import { TiposServicoPersistence } from 'src/tipos_servico/tipos_servico.persistence';


@Injectable()
export class DefaultsService {

     constructor(
        public papeisService:PapeisUsuarioService,
        public tiposService:TiposClientesService,
        public preferenciaPersistence:PreferenciasAtendimentoPersistence,
        public chamadosStatusPersistence:ChamadoEstadosPersistence,
        public chamadosPrioridadePersistence:ChamadoPrioridadesPersistence,
        public statusOrcamentoService:StatusOrcamentosService,
        public statusOrdensServicoService:StatusOrdensServicoService,
        public categoriasProblemaPersistence:CategoriasProblemaPersistence,
        public tiposServicoPersistence:TiposServicoPersistence,
        

    ){
        this.Initializing();
    }

    public Initializing(){
        this.papeisService.InitializingDefaultsValues();
        this.tiposService.InitializingDefaultsValues();
        this.preferenciaPersistence.InitializingDefaultsValues();
        this.chamadosStatusPersistence.InitializingDefaultsValues();
        this.chamadosPrioridadePersistence.InitializingDefaultsValues();
        this.statusOrcamentoService.InitializingDefaultsValues();
        this.statusOrdensServicoService.InitializingDefaultsValues();
        this.categoriasProblemaPersistence.InitializingDefaultsValues();
        this.tiposServicoPersistence.InitializingDefaultsValues();
    }
}
