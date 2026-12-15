import { RxCheckCircled, RxClock, RxLayers, RxPinRight } from "react-icons/rx";
import type { ChamdoManagerContent } from ".";

export const clienteContent:ChamdoManagerContent={
    content:"cliente",
    header:{
        addButton:true,
        title:"Meus chamados",
        detail:"Acompanhe os seus pedidos de suporte"
    },
    stats:[
        { cor:"black", Icon:RxLayers, title:"Total", value:0 },
        { cor:"blue", Icon:RxPinRight, title:"Ativos", value:0 },
        { cor:"orange", Icon:RxClock, title:"Em espera", value:0 },
        { cor:"green", Icon:RxCheckCircled, title:"Concluídos", value:0 },
    ],
    table:{
        column:[
            { campo: 'codigo', label: 'Código' },
            { campo: 'estado', label: 'Status' },
            { campo: 'categoriaProblema', label: 'Categoria' },
            { campo: 'dataEnvio', label: 'Data' },
            { campo: 'acoes', label: 'Ações' },
        ],
        addButton:true,
        editButton:false,
        removeButton:false,
        triarButton:false,
        atender:false
    }
}
