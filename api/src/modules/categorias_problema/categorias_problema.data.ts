import { Defaults } from "src/modules/defaults/defaults.interface"


 export const DEFAULT_CATEGORIA_PROBLEMA:Defaults[]=[
    {"codigo":'hardware',"nome": 'Hardware',"descricao": 'Falhas em equipamento físico.'},
    {"codigo":'software', "nome":'Software',"descricao": 'Problemas em aplicações ou sistemas.'},
    {"codigo":'rede_internet', "nome":'Rede e Internet', "descricao":'Falhas de conexão, rede local ou acesso externo.'},
    {"codigo":'seguranca', "nome":'Segurança', "descricao":'Incidentes, acessos indevidos ou proteção.'},
    {"codigo":'impressora', "nome":'Impressora',"descricao": 'Problemas em impressão ou periféricos.'},
    {"codigo":'email', "nome":'Email', "descricao":'Falhas em contas, envio ou receção de email.'},
    {"codigo":'acesso_conta',"nome": 'Acesso à conta',"descricao": 'Problemas de login, senha ou permissões.'},
    {"codigo":'energia', "nome":'Energia',"descricao": 'Falhas ligadas a energia ou alimentação.'},
    {"codigo":'outro', "nome":'Outro', "descricao":'Categoria genérica para outros cenários.'}
]
