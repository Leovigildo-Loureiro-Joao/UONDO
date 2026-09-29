import PublicLayout from '@/layouts/public/PublicLayout'
import SuccessHeader from '@/features/chamados/components/sucesso/SuccessHeader'
import ProtocolBox from '@/features/chamados/components/sucesso/ProtocolBox'
import TicketSummary from '@/features/chamados/components/sucesso/TicketSummary'
import MailAlert from '@/features/chamados/components/sucesso/MailAlert'
import SuccessActions from '@/features/chamados/components/sucesso/SuccessActions'
import TicketSidebar from '@/features/chamados/components/abrir-chamado/TicketSidebar'
import { LuCheck, LuFileText, LuUsers } from 'react-icons/lu'
import { BiSupport } from 'react-icons/bi';
import { motion } from 'motion/react'
import { sucess } from '@/assets'

const proximosPassos = [
  { icon: LuFileText, title: 'A equipa analisa o pedido', description: 'O chamado foi encaminhado para análise técnica.' },
  { icon: LuUsers, title: 'Receberá atualização', description: 'O estado do atendimento poderá ser acompanhado online.' },
  { icon: BiSupport, title: 'Atendimento conforme prioridade', description: 'Clientes mensais têm prioridade segundo o contrato.' },
]

export default function ChamadoEnviado() {
  const params = new URLSearchParams(window.location.search)
  const codigoFromUrl = params.get('codigo') || ''
  // @ts-ignore - state vem do navigate
  const state = (window.history.state?.usr as any) || {}
  const codigo = state?.codigo || codigoFromUrl || '#1258'
  const falhasUpload: { arquivo: string; motivo: string }[] = state?.upload?.falhas ?? []

  return (
    <>
      <section>
        <div className="max-w-[1480px] mx-auto px-4 pb-0 sm:px-6 lg:px-8 py-10">
          <SuccessHeader />
        </div>
      </section>

      <div className="max-w-[1480px]  mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex gap-8 items-start">
          <div className="flex-1 min-w-0 bg-white p-10 flex flex-col gap-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="flex items-center gap-x-4   rounded-full text-green-600"
            >
            <motion.img
              src={sucess} alt=""
              className='w-64 -translate-y-10'
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.15,1] }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: 0.5 }}
            />
            <div className='gap-y-2 flex flex-col'>
              <h1 className="text-3xl sm:text-4xl font-bold text-ink tracking-tight">
                Chamado enviado com sucesso
              </h1>
              <p className="text-base text-carbon leading-relaxed max-w-xl">
                Recebemos a sua solicitação de atendimento. <br></br>A nossa equipa técnica irá
                analisar o chamado e dar seguimento conforme <br></br>a prioridade e disponibilidade.
              </p>
               <ProtocolBox protocol={codigo} />
            </div>
           

            </motion.div>
          
            
            <TicketSummary state={state} />
            {falhasUpload.length > 0 && (
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-800">
                <strong>O chamado foi criado, mas {falhasUpload.length} anexo(s) falharam:</strong>
                <ul className="mt-1 list-disc pl-5">
                  {falhasUpload.map((f) => (
                    <li key={f.arquivo}>{f.arquivo} — {f.motivo}</li>
                  ))}
                </ul>
                <p className="mt-1">Pode reenviá-los a partir do acompanhamento do chamado.</p>
              </div>
            )}
            <MailAlert />
            <SuccessActions />
            <div className="rounded-xl bg-brand-50 border border-brand-100 p-4 text-sm text-brand-800">
              <strong>Crie uma conta para acompanhar em qualquer dispositivo</strong>
              <p className="text-brand-600">O acesso provisório fica neste navegador (sessionStorage). Noutro dispositivo, use seu email + código <em>{codigo}</em> para gerar novo acesso, ou crie uma conta para histórico permanente.</p>
            </div>
          </div>
          <TicketSidebar
            sectionTitle="Próximos passos"
            steps={proximosPassos}
            helpText="Entre em contacto com a equipa da UONDO."
          />
        </div>
      </div>
    </>
  )
}
