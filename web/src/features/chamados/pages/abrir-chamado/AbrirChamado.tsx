import PublicLayout from '../../../../layouts/public/PublicLayout'
import TicketHeader from '../../../../components/abrir-chamado/TicketHeader'
import TicketForm from '../../../../components/abrir-chamado/TicketForm'
import TicketSidebar from '../../../../components/abrir-chamado/TicketSidebar'
import { LuFileText, LuUsers } from 'react-icons/lu'
import { BiSupport } from 'react-icons/bi'
import { chamadoService } from '../../api/chamado.service'

const abrirChamadoSteps = [
  { icon: LuFileText, title: 'Envie o chamado', description: 'Preencha o formulário com os detalhes do problema.' },
  { icon: LuUsers, title: 'A equipa analisa', description: 'A UONDO avalia a solicitação e define as ações necessárias.' },
  { icon: BiSupport, title: 'Receba acompanhamento', description: 'O chamado é acompanhado até a resolução do atendimento.' },
]

export default function AbrirChamado() {

  return (
    <PublicLayout>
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
    </PublicLayout>
  )
}
