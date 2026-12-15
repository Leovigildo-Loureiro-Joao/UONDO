import { Injectable } from '@nestjs/common';
import { CategoriasProblemaRepository } from 'src/modules/categorias_problema/categorias_problema.repository';
import { ChamadoEstadosRepository } from 'src/modules/chamado_estados/chamado_estados.repository';
import { ChamadoPrioridadesRepository } from 'src/modules/chamado_prioridades/chamado_prioridades.repository';
import { PapeisUsuarioRepository } from 'src/modules/papeis_usuario/papeis_usuario.repository';
import { PerfilRepository } from 'src/modules/perfil/perfil.repository';
import { PreferenciasAtendimentoRepository } from 'src/modules/preferencias_atendimento/preferencias_atendimento.repository';
import { StatusOrcamentoRepository } from 'src/modules/status_orcamentos/status_orcamentos.repository';
import { StatusOrdensServicoRepository } from 'src/modules/status_ordens_servico/status_ordens_servico.repository';
import { TiposClienteRepository } from 'src/modules/tipos_clientes/tipos_cliente.repository';
import { TiposServicoRepository } from 'src/modules/tipos_servico/tipos_servico.repository';


@Injectable()
export class DefaultsService {
 
     constructor(
        public papeisService:PapeisUsuarioRepository,
        public tiposService:TiposClienteRepository,
        public preferenciaRepository:PreferenciasAtendimentoRepository,
        public chamadosStatusRepository:ChamadoEstadosRepository,
        public chamadosPrioridadeRepository:ChamadoPrioridadesRepository,
        public statusOrcamentoService:StatusOrcamentoRepository,
        public statusOrdensServicoService:StatusOrdensServicoRepository,
        public categoriasProblemaRepository:CategoriasProblemaRepository,
        public tiposServicoRepository:TiposServicoRepository,
        public perfilRepo:PerfilRepository,
        

    ){
        this.Initializing();
    }

    public Initializing(){
        
        this.chamadosPrioridadeRepository.InitializingDefaultsValues();
        this.categoriasProblemaRepository.InitializingDefaultsValues();

        this.preferenciaRepository.InitializingDefaultsValues();
        this.tiposService.InitializingDefaultsValues();
        this.tiposServicoRepository.InitializingDefaultsValues();
        this.chamadosStatusRepository.InitializingDefaultsValues();
        this.statusOrcamentoService.InitializingDefaultsValues();
        this.statusOrdensServicoService.InitializingDefaultsValues();
        this.papeisService.InitializingDefaultsValues();
        this.perfilRepo.createSystemUser()
       
    }
}
