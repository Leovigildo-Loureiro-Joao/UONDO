import { Injectable } from "@nestjs/common"
import { AtendimentoDto, AtendimentoFullDto } from "./dto"

@Injectable()
export class AtendimentoMapper {

    public mapperAtendimentoDto(atendimentos:any[]):AtendimentoDto[]{
        return atendimentos.map(
        (atendimento)=>{
            const chamado=atendimento.chamado.codigo
            const modalidadeExecucao=atendimento.modalidadeExecucao.nome
            const tecnicoResponsavel=atendimento.tecnicoResponsavel.nome
            const orcamento=atendimento.orcamento.valorTotal
            const ordemServico=atendimento.ordemServico.codigo

            return {
                diagnostico: atendimento.diagnostico,
                observacoesTecnicas: atendimento.observacoesTecnicas,
                dataInicio: atendimento.dataInicio,
                dataFim: atendimento.dataFim,
                chamado,
                modalidadeExecucao,
                tecnicoResponsavel,
                orcamento,
                ordemServico
            }
        }
        )
    }

    public mapperAtendimentoDtoOne(atendimento:any):AtendimentoFullDto{
 
            const chamado=atendimento.chamado.codigo
            const modalidadeExecucao=atendimento.modalidadeExecucao.nome
            const tecnicoResponsavel=atendimento.tecnicoResponsavel.id
            const orcamento=atendimento.orcamento.valorTotal
            const ordemServico=atendimento.ordemServico.codigo
            const relatorio=atendimento.relatorio.codigo
            const anexos=atendimento.anexos.id
            return {
                diagnostico: atendimento.diagnostico,
                observacoesTecnicas: atendimento.observacoesTecnicas,
                dataInicio: atendimento.dataInicio,
                dataFim: atendimento.dataFim,
                anexos,
                relatorio,
                chamado,
                modalidadeExecucao,
                tecnicoResponsavel,
                orcamento,
                ordemServico
            }
        }
        
    

}
