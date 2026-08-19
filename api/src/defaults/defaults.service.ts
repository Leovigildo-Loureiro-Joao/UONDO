import { Injectable } from '@nestjs/common';
import { CategoriasProblemaService } from 'src/categorias_problema/categorias_problema.service';
import { ChamadoEstadosService } from 'src/chamado_estados/chamado_estados.service';
import { ChamadoPrioridadesService } from 'src/chamado_prioridades/chamado_prioridades.service';
import { PapeisUsuarioService } from 'src/papeis_usuario/papeis_usuario.service';
import { PreferenciasAtendimentoService } from 'src/preferencias_atendimento/preferencias_atendimento.service';
import { StatusOrcamentosService } from 'src/status_orcamentos/status_orcamentos.service';
import { StatusOrdensServicoService } from 'src/status_ordens_servico/status_ordens_servico.service';
import { TiposClientesService } from 'src/tipos_clientes/tipos_clientes.service';
import { TiposServicoService } from 'src/tipos_servico/tipos_servico.service';

@Injectable()
export class DefaultsService {

     constructor(
        public papeisService:PapeisUsuarioService,
        public tiposService:TiposClientesService,
        public preferenciaService:PreferenciasAtendimentoService,
        public chamadosStatusService:ChamadoEstadosService,
        public chamadosPrioridade:ChamadoPrioridadesService,
        public statusOrcamentoService:StatusOrcamentosService,
        public statusOrdensServicoService:StatusOrdensServicoService,
        public categoriasProblemaService:CategoriasProblemaService,
        public tiposServicoService:TiposServicoService,
        

    ){
        this.Initializing();
    }

    public Initializing(){
        this.papeisService.InitializingDefaultsValues();
        this.tiposService.InitializingDefaultsValues();
        this.preferenciaService.InitializingDefaultsValues();
        this.chamadosStatusService.InitializingDefaultsValues();
        this.chamadosPrioridade.InitializingDefaultsValues();
        this.statusOrcamentoService.InitializingDefaultsValues();
        this.statusOrdensServicoService.InitializingDefaultsValues();
        this.categoriasProblemaService.InitializingDefaultsValues();
        this.tiposServicoService.InitializingDefaultsValues();
    }
}
