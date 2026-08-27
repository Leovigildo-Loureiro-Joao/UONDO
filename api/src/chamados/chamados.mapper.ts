import { Injectable } from "@nestjs/common";
import { ChamadoCliente, ChamadoTech, ChamadoTechAll } from "./dto";
import { OrcamentoService } from "src/orcamento/orcamento.service";
import { ChamadoFindAll, ChamadoProvisory, ChamadoRelationAll } from "./chamados.types";


@Injectable()
export class ChamadoMapper {
    constructor(
        private orcamentoService:OrcamentoService
    ) {}

    public async formattedChamadoCliente(chamado: ChamadoProvisory): Promise<ChamadoCliente> {
        const cliente = chamado.cliente;
        const preferencia = chamado.preferenciaAtendimento;
        const prioridade = chamado.prioridade;
        const tipoServico = chamado.tipoServico;
        const estado = chamado.estado;
        const categoria = chamado.categoriaProblema;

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

    public async formattedChamadoTechAll(chamado: ChamadoRelationAll): Promise<ChamadoTechAll> {
        const tecnicoResponsavel=this.nullPerfil(chamado.tecnicoResponsavel)
        const abertutaPerfil=this.nullPerfil(chamado.abertoPorPerfil)
        const triadoPerfil=this.nullPerfil(chamado.triadoPorPerfil)
        const cliente=chamado.cliente
        const orcamento=await this.orcamentoService.quantiaChamado(chamado.id)
        const preferencia=chamado.preferenciaAtendimento
        const prioridade=chamado.prioridade
        const tipoServico=chamado.tipoServico
        const estado=chamado.estado
        const categoria=chamado.categoriaProblema
        return {
            nome:cliente!.nomeResponsavel,
            email:cliente!.email!,
            empresa:cliente!.empresa,
            telefone:cliente!.contacto,
            localizacao:cliente!.localizacao,
            descricaoProblema:chamado.descricaoProblema,
            preferenciaAtendimeto:preferencia!.nome,
            prioridade:prioridade!.nome,
            tipoServico:tipoServico!.nome,
            estado:estado!.nome,
            codigo:chamado.codigo!,
            dataEnvio:chamado.createdAt,
            dataConclusao:chamado.dataConclusao!,
            dataAgendada:chamado.dataAgendamentoDiagnostico!,
            categoriaProblema:categoria!.nome,
            urgenciaRelatada:chamado.urgenciaRelatada,
            tecnicoResponsavel:tecnicoResponsavel!,
            abertoPor:abertutaPerfil!,
            triadoPor:triadoPerfil!,
            observacoesInternas:chamado.observacoesInternas!,
            orcamento:orcamento

        }
    }

        public nullPerfil(perfil: { nome: string } | null): string {
            if (perfil == null) {
                return "vazio";
            }
            return perfil.nome;
        }

       public async formattedChamadoTech(chamado: ChamadoFindAll): Promise<ChamadoTech> {
        const tecnicoResponsavel=this.nullPerfil(chamado.tecnicoResponsavel)
        const cliente=chamado.cliente
        const orcamento=await this.orcamentoService.quantiaChamado(chamado.id)
        const prioridade=chamado.prioridade
        const tipoServico=chamado.tipoServico
        const estado=chamado.estado
        const categoria=chamado.categoriaProblema
        return {
            nome:cliente!.nomeResponsavel,
            empresa:cliente!.empresa,
            descricaoProblema:chamado.descricaoProblema,
            prioridade:prioridade!.nome,
            tipoServico:tipoServico!.nome,
            estado:estado!.nome,
            codigo:chamado.codigo!,
            dataAgendada:chamado.dataAgendamentoDiagnostico!,
            categoriaProblema:categoria!.nome,
            tecnicoResponsavel:tecnicoResponsavel!,
            orcamento:orcamento
        }
    }

}
