interface ConfiguracaoUsuario {
  id: string
  nome: string
  email: string
  papel: string
  permissoes: string[]
  status: 'ativo' | 'inativo'
  ultimoAcesso?: string
  criadoEm: string
}