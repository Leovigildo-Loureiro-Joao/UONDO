import { motion } from 'motion/react'
import { RxHome } from 'react-icons/rx'

export default function TicketHeader() {
  return (
    <section>
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-0">
        <motion.div
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col gap-4"
        >
          <div className="flex items-center gap-2 text-sm text-muted">
            <RxHome size={20} />
            <a href="/" className="hover:text-brand-500 text-base text-muted transition">Inicio</a>
            <span className="text-black text-base">/</span>
            <span className="text-ink font-semibold text-base">Abrir Chamado</span>
          </div>

          <h1 className="text-5xl sm:text-6xl font-bold text-ink tracking-tight">
            Abrir chamado técnico
          </h1>
          <div className='flex flex-col '>
            <p className="text-lg text-gray-800 leading-relaxed max-w-2xl">
              Preencha os dados abaixo para solicitar atendimento.
            </p>
            <p className="text-lg text-gray-800 leading-relaxed max-w-2xl">
              Clientes com
              plano mensal recebem prioridade conforme o contrato.
            </p>
          </div>
          
        </motion.div>
      </div>
    </section>
  )
}
