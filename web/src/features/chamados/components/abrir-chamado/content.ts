import { BiSupport } from "react-icons/bi";
import { LuCrown } from "react-icons/lu";

export const clientTypes = [ 
  {
    id: 'remoto',
    value: 'remoto',
    label: 'Resolver à distância (recomendado)',
    description: 'Acesso remoto seguro — mais rápido e sem deslocação',
    icon: BiSupport,
    activeBg: 'bg-carbonlight',
    activeText: 'text-white',
    inactiveBg: 'bg-carbonlight/20',
    inactiveText: 'text-carbonlight',
  },
  {
    id: 'presencial',
    value: 'presencial',
    label: 'Preciso de técnico no local',
    description: 'Deslocação agendada — ideal quando é hardware/rede',
    icon: LuCrown,
    activeBg: 'bg-steel/30',
    activeText: 'text-ink',
    inactiveBg: 'bg-steel/10',
    inactiveText: 'text-steel',
  },
]

export const solicitanteFields = [
  { name: 'nome', label: 'Nome completo', type: 'text', placeholder: 'Digite seu nome completo' },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'exemplo@empresa.com' },
  { name: 'empresa', label: 'Empresa', type: 'text', placeholder: 'Nome da empresa' },
  { name: 'localizacao', label: 'Localização', type: 'text', placeholder: 'Escritório principal, sala TI, filial Luanda' },
] as const
