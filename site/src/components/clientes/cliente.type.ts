
//Api interface request
export interface ClienteType {
  id:number
  nome: string
  contacto: string
  email: string
  telefone: string
  localizacao: string
  status:'leads'|'cadastrado'|'oportunidade',
  created_at:string
  last_call:string
}

export interface ClienteNewFormState extends Omit<ClienteType,'id'> {
}


export interface StatsCliente {
  total: number
  clientSemConta:number
  clienteComConta:number
  mediaSatisfacao:number
}

export interface FiltrosCliente {
  status: string[]
  created_at?: string[]
  last_call?: string[]
  email: string[]
  localizacao: string[]
  busca:string
  nome: string[]
  contacto?: string[]
}

//Content interface

export interface ClientField{
  name: keyof ClienteNewFormState
  label: string
  type: string
  placeholder: string
  required?: boolean
}

//Props interface


export interface NovoClienteFormProps {
  form: ClienteNewFormState
  onChange: (field: keyof ClienteNewFormState, value: string) => void
  onSubmit: () => void
}

export interface ClienteProps {
  clientes: ClienteType[]
}

export interface ClienteSearchProps extends ClienteProps{
  
}

export interface TableClienteProps extends ClienteProps {
  search:string
}

