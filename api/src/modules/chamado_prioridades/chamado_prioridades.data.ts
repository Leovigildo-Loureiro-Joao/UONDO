import { DefaultsCallPriority } from "src/modules/defaults/defaults.interface"



 export const DEFAULT_CALL_PRIORIDADE:DefaultsCallPriority[]=[
   {"codigo":'baixa', "nome":'Baixa',nivel: 1,destacarPainel: false,"descricao": 'Impacto reduzido e sem urgência alta.'},
  {"codigo":'media', "nome":'Média',nivel: 2,destacarPainel: false, "descricao":'Impacto moderado com resposta normal.'},
  {"codigo":'alta', "nome":'Alta', nivel:3,destacarPainel: false, "descricao":'Requer atenção prioritária.'},
  {"codigo":'critica', "nome":'Crítica',nivel: 4, destacarPainel:true, "descricao":'Interrompe operação ou exige resposta imediata.'}
]

