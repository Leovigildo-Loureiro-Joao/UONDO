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
  // Especialidades do técnico (só papel tecnico). Vão no PUT /perfil/bussiness.
  servicosCodigos?: string[];
  categoriasCodigos?: string[];
  capacidadeMax?: number;
}
export interface ClienteCreateAccount {
  
  nome: string 
  empresa:string
  tipoCliente:string
  localizacao:string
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
  ativo?:boolean
  // Especialidades do técnico (passo 4 do matching). Vão como CODIGOS;
  // o backend resolve para IDs. Só enviadas quando papel == 'tecnico'.
  servicosCodigos?: string[]
  categoriasCodigos?: string[]
  capacidadeMax?: number
}