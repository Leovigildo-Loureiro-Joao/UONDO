import { RxCheckCircled, RxClock, RxLayers, RxExclamationTriangle } from "react-icons/rx";
import type { ChamdoManagerContent } from ".";

export const tecnicoContent:ChamdoManagerContent={
    content:"tecnico",
    header:{
        addButton:false,
        title:"Meus atendimentos",
        detail:"Chamados atribuídos a si"
    },
    stats:[
        { cor:"black", Icon:RxLayers, title:"Total", value:0 },
        { cor:"blue", Icon:RxClock, title:"Em atendimento", value:0 },
        { cor:"red", Icon:RxExclamationTriangle, title:"Críticos", value:0 },
        { cor:"green", Icon:RxCheckCircled, title:"Concluídos", value:0 },
    ],
    table:{
        column:[
            { campo: 'codigo', label: 'Código' },
            { campo: 'nome', label: 'Cliente' },
            { campo: 'estado', label: 'Status' },
            { campo: 'tipoServico', label: 'Serviço' },
            { campo: 'prioridade', label: 'Prioridade' },
            { campo: 'categoriaProblema', label: 'Categoria' },
            { campo: 'dataAgendada', label: 'Agendado' },
            { campo: 'acoes', label: 'Ações' },
        ],
        addButton:false,
        editButton:false,
        removeButton:false,
        triarButton:false,
        atender:true
    }
}
