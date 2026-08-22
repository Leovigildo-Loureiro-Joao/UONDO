import { Injectable } from "@nestjs/common";
import { Chamado } from "generated/prisma/browser";
import { ChamadoCliente, ChamadoTech, ChamadoTechAll } from "./dto";
import { ClientesRepository } from "src/clientes/clientes.repository";
import { CategoriasProblemaRepository } from "src/categorias_problema/categorias_problema.repository";
import { ChamadoEstadosRepository } from "src/chamado_estados/chamado_estados.repository";
import { TiposServicoRepository } from "src/tipos_servico/tipos_servico.repository";
import { ChamadoPrioridadesRepository } from "src/chamado_prioridades/chamado_prioridades.repository";
import { PreferenciasAtendimentoRepository } from "src/preferencias_atendimento/preferencias_atendimento.repository";
import { PerfilRepository } from "src/perfil/perfil.repository";
import { OrcamentoRepository } from "src/orcamento/orcamento.repository";
import { OrcamentoService } from "src/orcamento/orcamento.service";

@Injectable()
export class ChamadoMapper {
    constructor(
        private clientesRepository:ClientesRepository,
        private perfilRepository:PerfilRepository,
        private categoriaRepository:CategoriasProblemaRepository,
        private chamadosEstadoRepository:ChamadoEstadosRepository,
        private tipoServicoRepository:TiposServicoRepository,
        private chamadosPrioridadeRepository:ChamadoPrioridadesRepository,
        private preferenciaAtendimentoRepository:PreferenciasAtendimentoRepository,
        private orcamentoService:OrcamentoService
    ) {}

    public async formattedChamadoCliente(chamado:Chamado):Promise<ChamadoCliente> {
        const cliente=await this.clientesRepository.findById(chamado.clienteId)
        const preferencia=await this.preferenciaAtendimentoRepository.findById(chamado.preferenciaAtendimentoId)
        const prioridade=await this.chamadosPrioridadeRepository.findById(chamado.prioridadeId)
        const tipoServico=await this.tipoServicoRepository.findById(chamado.tipoServicoId)
        const estado=await this.chamadosEstadoRepository.findById(chamado.estadoId)
        const categoria=await this.categoriaRepository.findById(chamado.categoriaProblemaId)
        return {
            nome:cliente.nomeResponsavel,
            email:cliente.email!,
            empresa:cliente.empresa,
            telefone:cliente.contacto,
            localizacao:cliente.localizacao,
            descricaoProblema:chamado.descricaoProblema,
            preferenciaAtendimento:preferencia.nome,
            prioridade:prioridade.nome,
            tipoServico:tipoServico.nome,
            estado:estado.nome,
            codigo:chamado.codigo!,
            dataEnvio:chamado.createdAt,
            dataConclusao:chamado.dataConclusao,
            dataAgendada:chamado.dataAgendamentoDiagnostico,
            categoriaProblema:categoria.nome,
            urgenciaRelatada:chamado.urgenciaRelatada,
        }
    }

    public async formattedChamadoTechAll(chamado:Chamado):Promise<ChamadoTechAll> {
        const tecnicoResponsavel=await this.perfilRepository.findById(chamado.tecnicoResponsavelId!)
        const abertutaPerfil=await this.perfilRepository.findById(chamado.abertoPorPerfilId!)
        const triadoPerfil=await this.perfilRepository.findById(chamado.triadoPorPerfilId!)
        const cliente=await this.clientesRepository.findById(chamado.clienteId)
        const orcamento=await this.orcamentoService.quantiaChamado(chamado.id)
        const preferencia=await this.preferenciaAtendimentoRepository.findById(chamado.preferenciaAtendimentoId)
        const prioridade=await this.chamadosPrioridadeRepository.findById(chamado.prioridadeId)
        const tipoServico=await this.tipoServicoRepository.findById(chamado.tipoServicoId)
        const estado=await this.chamadosEstadoRepository.findById(chamado.estadoId)
        const categoria=await this.categoriaRepository.findById(chamado.categoriaProblemaId)
        return {
            nome:cliente.nomeResponsavel,
            email:cliente.email!,
            empresa:cliente.empresa,
            telefone:cliente.contacto,
            localizacao:cliente.localizacao,
            descricaoProblema:chamado.descricaoProblema,
            preferenciaAtendimeto:preferencia.nome,
            prioridade:prioridade.nome,
            tipoServico:tipoServico.nome,
            estado:estado.nome,
            codigo:chamado.codigo!,
            dataEnvio:chamado.createdAt,
            dataConclusao:chamado.dataConclusao!,
            dataAgendada:chamado.dataAgendamentoDiagnostico!,
            categoriaProblema:categoria.nome,
            urgenciaRelatada:chamado.urgenciaRelatada,
            tecnicoResponsavel:tecnicoResponsavel.nome,
            abertoPor:abertutaPerfil.nome,
            triadoPor:triadoPerfil.nome,
            observacoesInternas:chamado.observacoesInternas!,
            orcamento:orcamento

        }
    }

       public async formattedChamadoTech(chamado:Chamado):Promise<ChamadoTech> {
        const tecnicoResponsavel=await this.perfilRepository.findById(chamado.tecnicoResponsavelId!)
        const cliente=await this.clientesRepository.findById(chamado.clienteId)
        const orcamento=await this.orcamentoService.quantiaChamado(chamado.id)
        const prioridade=await this.chamadosPrioridadeRepository.findById(chamado.prioridadeId)
        const tipoServico=await this.tipoServicoRepository.findById(chamado.tipoServicoId)
        const estado=await this.chamadosEstadoRepository.findById(chamado.estadoId)
        const categoria=await this.categoriaRepository.findById(chamado.categoriaProblemaId)
        return {
            nome:cliente.nomeResponsavel,
            empresa:cliente.empresa,
            descricaoProblema:chamado.descricaoProblema,
            prioridade:prioridade.nome,
            tipoServico:tipoServico.nome,
            estado:estado.nome,
            codigo:chamado.codigo!,
            dataAgendada:chamado.dataAgendamentoDiagnostico!,
            categoriaProblema:categoria.nome,
            tecnicoResponsavel:tecnicoResponsavel.nome,
            orcamento:orcamento
        }
    }

}
