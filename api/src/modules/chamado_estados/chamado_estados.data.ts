import { DefaultsCallPriority, DefaultsCallStatus } from "src/modules/defaults/defaults.interface"



 export const DEFAULT_CALL_STATUS:DefaultsCallStatus[]=[
   {"codigo":'recebido',"nome": 'Recebido', "ordem":1,"ehFinal": false, "destacarPainel":false,"descricao": 'Chamado recebido pelo sistema.'},
  {"codigo":'em_triagem',"nome": 'Em triagem',"ordem": 2, "ehFinal":false, "destacarPainel":true, "descricao":'Chamado em análise inicial.'},
  {"codigo":'diagnostico_agendado',"nome": 'Diagnóstico agendado',"ordem": 3,"ehFinal": false, "destacarPainel":true,"descricao": 'Diagnóstico já foi marcado.'},
  {"codigo":'em_diagnostico', "nome":'Em diagnóstico', "ordem":4,"ehFinal": false, "destacarPainel":true, "descricao":'Diagnóstico em andamento.'},
  {"codigo":'aguardando_aprovacao', "nome":'Aguardando aprovação',"ordem": 5,"ehFinal": false, "destacarPainel":true, "descricao":'Aguardando decisão do cliente ou da gestão.'},
  {"codigo":'em_execucao', "nome":'Em execução', "ordem":6, "ehFinal":false, "destacarPainel":true, "descricao":'Intervenção ou serviço em execução.'},
  {"codigo":'concluido', "nome":'Concluído', "ordem":7, "ehFinal":true,"destacarPainel": false, "descricao":'Chamado finalizado com sucesso.'},
  {"codigo":'cancelado', "nome":'Cancelado', "ordem":8, "ehFinal":true,"destacarPainel": false, "descricao":'Chamado cancelado sem continuidade.'}
]

