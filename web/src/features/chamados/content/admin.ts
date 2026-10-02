import { RxCheckCircled, RxExclamationTriangle, RxLayers, RxPinRight } from "react-icons/rx";
import type { ChamdoManagerContent } from ".";

export const adminContent:ChamdoManagerContent={
    content:"administrador",
    header:{
        addButton:true,
        title:"Chamados",
        detail:"Gestão completa de tickets e suporte técnico"
    },
    stats:[
        {
            cor:"black",
            Icon:RxLayers,
            title:"Total",
            value:0

        },
        {
            cor:"blue",
            Icon:RxPinRight,
            title:"Ativos",
            value:0
        },
        {
            cor:"red",
            Icon:RxExclamationTriangle,
            title:"Criticos",
            value:0
        },
        {
            cor:"green",
            Icon:RxCheckCircled,
            title:"Concluidos hoje",
            value:0
        }
    ],
    table:{
        column:[
            { campo: 'codigo', label: 'Código' },
            { campo: 'nome', label: 'Cliente' },
            { campo: 'estado', label: 'Status' },
            { campo: 'tipoServico', label: 'Serviço' },
            { campo: 'prioridade', label: 'Prioridade' },
            { campo: 'tecnicoResponsavel', label: 'Técnico' },
            { campo: 'dataEnvio', label: 'Data' },
            { campo: 'orcamento', label: 'Valor' },
            { campo: 'acoes', label: 'Ações' },
        ],
        addButton:true,
        editButton:true,
        removeButton:true,
        triarButton:false,
        atender:false

    }
}