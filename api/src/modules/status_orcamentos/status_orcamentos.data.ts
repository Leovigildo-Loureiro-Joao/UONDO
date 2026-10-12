import { Defaults, DefaultsStatus } from "src/modules/defaults/defaults.interface"



 export const DEFAULT_STATUS_ORCAMENTO:DefaultsStatus[]=[
  {"codigo":'rascunho',"nome": 'Rascunho',cor:"slate", "ordem":1, "ehFinal":false,"descricao": 'Orçamento ainda em preparação.'},
  {"codigo":'enviado', "nome": 'Enviado', cor:"blue","ordem":2,  "ehFinal":false,"descricao": 'Orçamento já foi encaminhado.'},
  {"codigo":'aprovado', "nome": 'Aprovado', cor:"green","ordem":3,  "ehFinal":true, "descricao":'Orçamento aprovado.'},
  {"codigo":'rejeitado', "nome": 'Rejeitado',cor:"red", "ordem":4,  "ehFinal":true, "descricao":'Orçamento rejeitado.'},
  {"codigo":'cancelado', "nome": 'Cancelado', cor:"gray","ordem":5,  "ehFinal":true, "descricao":'Orçamento cancelado.'},
  {"codigo":'expirado', "nome": 'Expirado', cor:"amber","ordem":6,  "ehFinal":true, "descricao":'Prazo de validade do orçamento expirou.'}
]

