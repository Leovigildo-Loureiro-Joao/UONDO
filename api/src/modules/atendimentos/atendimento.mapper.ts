import { Injectable } from "@nestjs/common"
import { AtendimentoDto, AtendimentoFullDto } from "./dto"

@Injectable()
export class AtendimentoMapper {

    public mapperAtendimentoDto(atendimentos:any[]):AtendimentoDto[]{
        return atendimentos.map(
        (atendimento)=>{
            const chamado=atendimento.chamado?.codigo ?? null
            const chamadoId=atendimento.chamado?.id ?? atendimento.chamadoId ?? null
            const modalidadeExecucao=atendimento.modalidadeExecucao?.nome ?? null
            const tecnicoResponsavel=atendimento.tecnicoResponsavel?.nome ?? null
            const orcamento=atendimento.orcamento?.valorTotal ?? null
            const ordemServico=atendimento.ordemServico?.codigo ?? null

            return {
                id: atendimento.id,
                chamadoId,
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

            const chamado=atendimento.chamado?.codigo ?? null
            const chamadoId=atendimento.chamado?.id ?? atendimento.chamadoId ?? null
            const modalidadeExecucao=atendimento.modalidadeExecucao?.nome ?? null
            const tecnicoResponsavel=atendimento.tecnicoResponsavel?.id ?? null
            const orcamento=atendimento.orcamento?.valorTotal ?? null
            const ordemServico=atendimento.ordemServico?.codigo ?? null
            const relatorio=atendimento.relatorio?.codigo ?? null
            const anexos= Array.isArray(atendimento.anexos) ? atendimento.anexos.map((a:any)=>a.id) : atendimento.anexos?.id ?? null
            return {
                id: atendimento.id,
                chamadoId,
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
