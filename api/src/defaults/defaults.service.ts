import { Injectable } from '@nestjs/common';
import { CategoriasProblemaRepository } from 'src/categorias_problema/categorias_problema.repository';
import { ChamadoEstadosRepository } from 'src/chamado_estados/chamado_estados.repository';
import { ChamadoPrioridadesRepository } from 'src/chamado_prioridades/chamado_prioridades.repository';
import { PapeisUsuarioRepository } from 'src/papeis_usuario/papeis_usuario,repository';
import { PapeisUsuarioService } from 'src/papeis_usuario/papeis_usuario.service';
import { PerfilRepository } from 'src/perfil/perfil.repository';
import { PreferenciasAtendimentoRepository } from 'src/preferencias_atendimento/preferencias_atendimento.repository';
import { StatusOrcamentosService } from 'src/status_orcamentos/status_orcamentos.service';
import { StatusOrdensServicoService } from 'src/status_ordens_servico/status_ordens_servico.service';
import { TiposClientesService } from 'src/tipos_clientes/tipos_clientes.service';
import { TiposServicoRepository } from 'src/tipos_servico/tipos_servico.repository';


@Injectable()
export class DefaultsService {
 
     constructor(
        public papeisService:PapeisUsuarioRepository,
        public tiposService:TiposClientesService,
        public preferenciaRepository:PreferenciasAtendimentoRepository,
        public chamadosStatusRepository:ChamadoEstadosRepository,
        public chamadosPrioridadeRepository:ChamadoPrioridadesRepository,
        public statusOrcamentoService:StatusOrcamentosService,
        public statusOrdensServicoService:StatusOrdensServicoService,
        public categoriasProblemaRepository:CategoriasProblemaRepository,
        public tiposServicoRepository:TiposServicoRepository,
        public perfilRepo:PerfilRepository,
        

    ){
        this.Initializing();
    }

    public Initializing(){
        this.papeisService.InitializingDefaultsValues();
        this.tiposService.InitializingDefaultsValues();
        this.preferenciaRepository.InitializingDefaultsValues();
        this.chamadosStatusRepository.InitializingDefaultsValues();
        this.chamadosPrioridadeRepository.InitializingDefaultsValues();
        this.statusOrcamentoService.InitializingDefaultsValues();
        this.statusOrdensServicoService.InitializingDefaultsValues();
        this.categoriasProblemaRepository.InitializingDefaultsValues();
        this.tiposServicoRepository.InitializingDefaultsValues();
        this.perfilRepo.createSystemUser()
       
    }
}
