export interface UserPerfil {
  id: string
  papel: string
  nome: string 
  email: string
  telefone: string 
  ativo: string

}
export interface UserPerfilAcess {
  id: string;
  nome: string;
  email: string | null;
  telefone: string | null;
  papel:string | null;
  cargo: string | null;
  ativo: string;
  createdAt: Date;
  ultimoAcesso: Date | null;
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

export interface UondoCreateAccountMember extends Omit<UondoCreateAccount,"key"> {
  ativo:boolean|true
}