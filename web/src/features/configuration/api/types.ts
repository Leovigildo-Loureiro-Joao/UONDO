export interface ConfiguracaoUsuario {
  id: string
  nome: string
  email: string
  papel: string
  permissoes: string[]
  status: 'ativo' | 'inativo'
  ultimoAcesso?: string
  criadoEm: string
}



export interface Usuario {
  id: string
  nome: string
  email: string
  papel: string
  cargo:string
  status: 'ativo' | 'inativo'
  telefone:string
  criadoEm: string
  ultimoAcesso: string
}