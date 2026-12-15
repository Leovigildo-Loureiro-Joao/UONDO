import { RxCheckCircled, RxClock, RxLayers, RxMagnifyingGlass } from "react-icons/rx";
import type { AtendimentoManagerContent } from ".";

export const tecnicoContent:AtendimentoManagerContent={
    content:"tecnico",
    header:{
        addButton:false,
        title:"Meus atendimentos",
        detail:"Diagnostique os chamados atribuídos a si"
    },
    stats:[
        { cor:"black", Icon:RxLayers, title:"Total", value:0 },
        { cor:"orange", Icon:RxMagnifyingGlass, title:"Por diagnosticar", value:0 },
        { cor:"blue", Icon:RxClock, title:"Em diagnóstico", value:0 },
        { cor:"green", Icon:RxCheckCircled, title:"Concluídos", value:0 },
    ],
    table:{
        column:[
            { campo: 'chamado', label: 'Chamado' },
            { campo: 'diagnostico', label: 'Diagnóstico' },
            { campo: 'modalidadeExecucao', label: 'Tipo' },
            { campo: 'dataInicio', label: 'Início' },
            { campo: 'dataFim', label: 'Fim' },
            { campo: 'acoes', label: 'Ações' },
        ],
        addButton:false,
        editButton:false,
        removeButton:false,
        diagnosticar:true
    }
}
