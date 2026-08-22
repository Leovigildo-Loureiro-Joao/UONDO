import { motion } from 'motion/react'
import { LuCrown } from 'react-icons/lu'
import { BiSupport } from 'react-icons/bi'
import type { IconType } from 'react-icons'

interface Step {
  icon: IconType
  title: string
  description: string
}

interface TicketSidebarProps {
  sectionTitle: string
  steps: Step[]
  helpText?: string
}

export default function TicketSidebar({ sectionTitle, steps, helpText = 'Fale com a UONDO antes de abrir o chamado.' }: TicketSidebarProps) {
  return (
    <motion.aside
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.15, ease: 'easeOut' }}
      className="w-[340px] flex-shrink-0 flex flex-col gap-5"
    >
      <div className="bg-white rounded-2xl shadow-soft p-6 flex flex-col gap-5">
        <h3 className="text-base font-bold text-ink">{sectionTitle}</h3>

        <div className="relative flex flex-col gap-5">
          <div className="absolute top-5 bottom-5 left-[19px] w-0.5 bg-line" />

          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.12 }}
                className="relative flex items-start gap-4"
              >
                <span className="relative z-10 flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-carbonlight text-white">
                  <Icon size={18} />
                </span>
                <div className="flex flex-col gap-1 pt-1">
                  <strong className="text-base font-bold text-ink">{step.title}</strong>
                  <p className="text-sm text-muted leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.25 }}
        className="bg-gradient-to-br from-carbonlight to-carbon rounded-2xl p-6 flex flex-col items-center text-center gap-4 shadow-soft"
      >
        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gold/20">
          <LuCrown className="w-6 h-6 text-gold" />
        </div>
        <h3 className="text-sm font-bold text-white leading-snug">
          Clientes com plano mensal têm prioridade
        </h3>
        <p className="text-sm text-white/70 leading-relaxed">
          Chamados de clientes mensais são tratados conforme o contrato,
          com histórico completo e acompanhamento recorrente.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.35 }}
        className="bg-white rounded-2xl shadow-soft p-6 flex flex-col items-center text-center gap-4"
      >
        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-offwhite">
          <BiSupport className="w-6 h-6 text-steel" />
        </div>
        <h3 className="text-base font-bold text-ink">Precisa de ajuda?</h3>
        <p className="text-sm text-muted">{helpText}</p>
        <motion.a
          href="/"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="inline-flex items-center justify-center w-full border border-line bg-white text-ink px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-offwhite hover:border-sage transition-all duration-200"
        >
          Falar com a UONDO
        </motion.a>
      </motion.div>
    </motion.aside>
  )
}
