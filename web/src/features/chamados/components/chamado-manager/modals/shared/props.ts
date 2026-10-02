import type { UseFormReturn } from "react-hook-form"
import type { ModalCreateChamadoFormData, ModalTriarChamadoFormData } from '@/features/chamados/schemas/index';
import type { ChamadoAll } from "@/features/chamados/api/type";
import type { Type } from '@/services/catalogos/type';
import type { AnexoChamado } from "@/features/chamados/api/chamado.service";
import type { TriagemAtualizacao } from "../../props.type";

interface ModalChamadoProps {
  isOpen: boolean
  onClose: () => void
  statuses:Type[]
  prioridades:Type[]
  categoria:Type[]
  servicos:Type[]
  chamado?: ChamadoAll
  type:"operador"|"administrador"|"tecnico"|"cliente"|undefined|string
  onSave: (e: HTMLFormElement,id?:string) => void
}


export interface ModalCriarEditarChamadoProps extends ModalChamadoProps{
  isOpen: boolean
  onClose: () => void
  form: UseFormReturn<ModalCreateChamadoFormData>|UseFormReturn<ModalTriarChamadoFormData>
  setChamadoSelecionado: React.Dispatch<React.SetStateAction<ChamadoAll | undefined>>
  chamado?: ChamadoAll
  onSave: (e: HTMLFormElement,id?:string) => void | Promise<any>
  /** Após gravação: leva a atualização otimista para a tabela */
  onSaved?: (atualizacao?: TriagemAtualizacao) => void
}

export interface ModalViewChamadoProps extends ModalChamadoProps{
  setVisualizandoChamado: React.Dispatch<React.SetStateAction<ChamadoAll | null>>
  onEdit?: (chamado: ChamadoAll) => void
  form: UseFormReturn<ModalCreateChamadoFormData>|UseFormReturn<ModalTriarChamadoFormData>
  /** Após upload de anexos — o pai pode refrescar a tabela */
  onAnexosChange?: (anexos: AnexoChamado[]) => void
  setChamadoSelecionado: React.Dispatch<React.SetStateAction<ChamadoAll | undefined>>
}


export interface FormCallProps{

    statuses:Type[]
    prioridades:Type[]
    categoria:Type[]
    servicos:Type[]
    onClose: () => void
    type:"operador"|"administrador"|"tecnico"|"cliente"|undefined|string
    chamado?: ChamadoAll
    form: UseFormReturn<ModalCreateChamadoFormData>|UseFormReturn<ModalTriarChamadoFormData>
    setView?:React.Dispatch<React.SetStateAction<boolean>>
    onSave: (e: HTMLFormElement,id?:string) => void | Promise<any>
    onSaved?: (atualizacao?: TriagemAtualizacao) => void
}