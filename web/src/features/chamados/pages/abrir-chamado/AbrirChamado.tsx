import { useEffect } from 'react'
import TicketHeader from '@/features/chamados/components/abrir-chamado/TicketHeader'
import TicketForm from '@/features/chamados/components/abrir-chamado/TicketForm'
import TicketSidebar from '@/features/chamados/components/abrir-chamado/TicketSidebar'
import { LuFileText, LuUsers } from 'react-icons/lu'
import { BiSupport } from 'react-icons/bi'

const abrirChamadoSteps = [
  { icon: LuFileText, title: 'Envie o chamado', description: 'Preencha o formulário com os detalhes do problema.' },
  { icon: LuUsers, title: 'A equipa analisa', description: 'A UONDO avalia a solicitação e define as ações necessárias.' },
  { icon: BiSupport, title: 'Receba acompanhamento', description: 'O chamado é acompanhado até a resolução do atendimento.' },
]

export default function AbrirChamado() {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
  }, [])

  return (
    <>
      <TicketHeader />

      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex gap-8 items-start">
          <TicketForm />
          <TicketSidebar
            sectionTitle="Como funciona"
            steps={abrirChamadoSteps}
          />
        </div>
      </div>
    </>
  )
}
