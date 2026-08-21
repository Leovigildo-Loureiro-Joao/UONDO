import { Injectable } from "@nestjs/common";
import { Chamado } from "generated/prisma/browser";
import { ChamadoCliente } from "./dto";
import { ClientesPersistence } from "src/clientes/clientes.persistence";
import { CategoriasProblemaPersistence } from "src/categorias_problema/categorias_problema.persistence";
import { ChamadoEstadosPersistence } from "src/chamado_estados/chamado_estados.persistence";
import { TiposServicoPersistence } from "src/tipos_servico/tipos_servico.persistence";
import { ChamadoPrioridadesPersistence } from "src/chamado_prioridades/chamado_prioridades.persistence";
import { PreferenciasAtendimentoPersistence } from "src/preferencias_atendimento/preferencias_atendimento.persistence";

@Injectable()
export class ChamadoFormatterDto {
    constructor(
        private clientesPersistence:ClientesPersistence,
        private categoriaPersistence:CategoriasProblemaPersistence,
        private chamadosEstadoPersistence:ChamadoEstadosPersistence,
        private tipoServicoPersistence:TiposServicoPersistence,
        private chamadosPrioridadePersistence:ChamadoPrioridadesPersistence,
        private preferenciaAtendimentoPersistence:PreferenciasAtendimentoPersistence
    ) {}

    public async formattedChamadoCliente(chamado:Chamado):Promise<ChamadoCliente> {
        const cliente=await this.clientesPersistence.findById(chamado.clienteId)
        const preferencia=await this.preferenciaAtendimentoPersistence.findById(chamado.preferenciaAtendimentoId)
        const prioridade=await this.chamadosPrioridadePersistence.findById(chamado.prioridadeId)
        const tipoServico=await this.tipoServicoPersistence.findById(chamado.tipoServicoId)
        const estado=await this.chamadosEstadoPersistence.findById(chamado.estadoId)
        const categoria=await this.categoriaPersistence.findById(chamado.categoriaProblemaId)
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

}