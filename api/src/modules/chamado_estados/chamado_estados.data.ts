import { DefaultsCallPriority, DefaultsCallStatus } from "src/modules/defaults/defaults.interface"



 export const DEFAULT_CALL_STATUS:DefaultsCallStatus[]=[
   {"codigo":'recebido',cor:"red","nome": 'Recebido', "ordem":1,"ehFinal": false, "destacarPainel":false,"descricao": 'Chamado recebido pelo sistema.'},
  {"codigo":'em_triagem',cor:"amber","nome": 'Em triagem',"ordem": 2, "ehFinal":false, "destacarPainel":true, "descricao":'Chamado em análise inicial.'},
  {"codigo":'diagnostico_agendado',cor:"purple","nome": 'Diagnóstico agendado',"ordem": 3,"ehFinal": false, "destacarPainel":true,"descricao": 'Diagnóstico já foi marcado.'},
  {"codigo":'em_diagnostico', cor:"violet","nome":'Em diagnóstico', "ordem":4,"ehFinal": false, "destacarPainel":true, "descricao":'Diagnóstico em andamento.'},
  {"codigo":'aguardando_aprovacao',cor:"orange", "nome":'Aguardando aprovação',"ordem": 5,"ehFinal": false, "destacarPainel":true, "descricao":'Aguardando decisão do cliente ou da gestão.'},
  {"codigo":'em_execucao', "nome":'Em execução',cor:"blue", "ordem":6, "ehFinal":false, "destacarPainel":true, "descricao":'Intervenção ou serviço em execução.'},
  {"codigo":'concluido', "nome":'Concluído',cor:"green", "ordem":7, "ehFinal":true,"destacarPainel": false, "descricao":'Chamado finalizado com sucesso.'},
  {"codigo":'cancelado', "nome":'Cancelado',cor:"gray", "ordem":8, "ehFinal":true,"destacarPainel": false, "descricao":'Chamado cancelado sem continuidade.'}
]

