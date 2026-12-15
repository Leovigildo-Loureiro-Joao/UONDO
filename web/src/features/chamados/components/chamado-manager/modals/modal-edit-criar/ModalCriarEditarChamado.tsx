import { ModalLayout } from "@/layouts/public/ModalLayout";
import type { ModalCriarEditarChamadoProps } from "../shared/props";
import { FormCall } from "../shared/FormCall";

// Modal de Edição de Usuário
export const ModalCriarEditarChamado = ({
  isOpen,
  onClose,
  type,
  form,
  chamado,
  statuses,
  prioridades,
  categoria,
  onSave,
  onSaved,
  servicos,
}: ModalCriarEditarChamadoProps) => {


  if (!isOpen) return null

  const title=()=>{
    switch (type) {
      case "administrador":
        return chamado ? 'Editar Chamado' : 'Novo Chamado';
      case "operador":
        return chamado ? 'Editar Triagem' : 'Triar Chamado';
      case "cliente":
        return chamado ? 'Editar Chamado' : 'Novo Chamado';
      default:
       return ""
    }
  }

  return (
     <ModalLayout show={isOpen} onClose={onClose} title={title()}>
         <FormCall 
           statuses={statuses} 
           prioridades={prioridades} 
           categoria={categoria} 
           servicos={servicos}
           form={form}
           type={type}
           onSave={onSave}
           onSaved={onSaved}
           onClose={onClose}
           chamado={chamado}
          />
    </ModalLayout>
  )
}