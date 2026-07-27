import { motion } from 'motion/react'
import { LuMail } from 'react-icons/lu'

export default function MailAlert() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.55 }}
      className="flex items-start gap-4 bg-brand-50/60 border border-brand-100 rounded-xl px-5 py-4"
    >
      <div className="flex items-center justify-center w-9 h-9 rounded-full bg-brand-500/10 text-brand-500 flex-shrink-0">
        <LuMail size={18} />
      </div>
      <div className="flex flex-col gap-1">
        <strong className="text-sm font-bold text-ink">Enviamos um e-mail de confirmação</strong>
        <p className="text-xs text-muted">Verifique a caixa de entrada e também a pasta de spam.</p>
      </div>
    </motion.div>
  )
}
