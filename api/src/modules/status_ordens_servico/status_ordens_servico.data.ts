import { Defaults, DefaultsStatus } from "src/modules/defaults/defaults.interface"



 export const DEFAULT_STATUS_ORDENS_SERVJCO:DefaultsStatus[]=[
    {"codigo":'aberta',"nome": 'Aberta',"ordem": 1,"ehFinal": false, "descricao":'Ordem de serviço criada.'},
  {"codigo":'agendada', "nome":'Agendada', "ordem":2, "ehFinal":false,"descricao": 'Execução agendada.'},
  {"codigo":'em_execucao', "nome":'Em execução', "ordem":3, "ehFinal":false, "descricao":'Serviço em execução.'},
  {"codigo":'pausada', "nome":'Pausada', "ordem":4, "ehFinal":false,"descricao": 'Serviço temporariamente suspenso.'},
  {"codigo":'concluida', "nome":'Concluída', "ordem":5, "ehFinal":true, "descricao":'Serviço concluído.'},
  {"codigo":'cancelada', "nome":'Cancelada', "ordem":6, "ehFinal":true, "descricao":'Ordem de serviço cancelada.'}
]
 