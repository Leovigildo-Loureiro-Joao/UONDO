import { RxCheckCircled, RxClock, RxLayers, RxTrash } from "react-icons/rx";
import type { ChamdoManagerContent } from ".";

export const operadorContent:ChamdoManagerContent={
    content:"operador",
     header:{
        addButton:false,
        title:"Area de triagem de chamados",
        detail:"Classifique, actualiza cada chamado"
    },
    stats:[
        {
            cor:"black",
            Icon:RxLayers,
            title:"Total",
            value:0
        },
        {
            cor:"green",
            Icon:RxCheckCircled,
            title:"Triados",
            value:0
        },
        {
            cor:"orange",
            Icon:RxClock,
            title:"Em espera",
            value:0
        },
        {
            cor:"red",
            Icon:RxTrash,
            title:"Cancelados",
            value:0
        }
    ],
     table:{
        column:[
            { campo: 'codigo', label: 'Código' },
            { campo: 'nome', label: 'Cliente' },
            { campo: 'status', label: 'Estado' },
            { campo: 'descricaoProblema', label: 'Descrição do problema' },
            { campo: 'urgenciaRelatada', label: 'Urgência do problema' },
            { campo: 'dataEnvio', label: 'Data' },
            { campo: 'acoes', label: 'Ações' },
        ],
        addButton:false,
        editButton:false,
        removeButton:false,
        triarButton:true

    }
    
}