import { Defaults } from "src/modules/defaults/defaults.interface"


 export const DEFAULT_CATEGORIA_PROBLEMA:Defaults[]=[
    {"codigo":'cliente',"nome":'Cliente',"descricao": 'Pessoa ou empresa que abre e acompanha chamados.'},
    {"codigo":'operador', "nome":'Operador UONDO',"descricao": 'Recebe, organiza e atualiza chamados.'},
    {"codigo":'tecnico', "nome":'Técnico', "descricao":'Executa diagnóstico, intervenção e recomendações.'},
    {"codigo":'administrador', "nome":'Administrador', "descricao":'Gere clientes, chamados, técnicos, estados e relatórios.'}
]
