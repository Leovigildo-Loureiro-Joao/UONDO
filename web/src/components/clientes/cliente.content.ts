import type { ClientField  } from "./cliente.type"

export const clienteNewFieldsForm: Array<ClientField> = [
  { name: 'nome', label: 'Empresa', type: 'text', placeholder: 'Nome da empresa', required: true },
  { name: 'contacto', label: 'Contacto', type: 'text', placeholder: 'Nome do responsável' },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'email@empresa.com' },
  { name: 'telefone', label: 'Telefone', type: 'tel', placeholder: '+244 900 000 000' },
  { name: 'localizacao', label: 'Localização', type: 'text', placeholder: 'Província / município' },
]


