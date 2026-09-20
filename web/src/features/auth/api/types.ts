export interface UserPerfil {
  id: string
  papel: string
  nome: string 
  email: string
  telefone: string 
  ativo: boolean
}

export interface ClienteCreateAccount {
  
  nome: string 
  empresa:string
  email: string
  telefone: string 
  senha:string
  comfSenha:string

}

export interface UondoCreateAccount extends Omit<ClienteCreateAccount,"empresa"> {
  key:string
  papel:string,
  cargo:string

}