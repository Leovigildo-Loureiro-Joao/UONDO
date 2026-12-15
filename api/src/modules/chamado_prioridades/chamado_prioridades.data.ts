import { DefaultsCallPriority } from "src/modules/defaults/defaults.interface"



 export const DEFAULT_CALL_PRIORIDADE:DefaultsCallPriority[]=[
   {"codigo":'baixa', "nome":'Baixa',cor:"green",nivel: 1,destacarPainel: false,"descricao": 'Impacto reduzido e sem urgência alta.'},
  {"codigo":'media', "nome":'Média',cor:"amber",nivel: 2,destacarPainel: false, "descricao":'Impacto moderado com resposta normal.'},
  {"codigo":'alta', "nome":'Alta',cor:"orange", nivel:3,destacarPainel: false, "descricao":'Requer atenção prioritária.'},
  {"codigo":'critica', "nome":'Crítica',cor:"red",nivel: 4, destacarPainel:true, "descricao":'Interrompe operação ou exige resposta imediata.'}
]

