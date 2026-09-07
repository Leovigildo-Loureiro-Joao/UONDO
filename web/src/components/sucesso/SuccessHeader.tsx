import { motion } from 'motion/react'
import { RxHome } from 'react-icons/rx'

export default function SuccessHeader() {
  return (
    <div className="flex flex-col gap-5">
     

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="flex flex-col gap-3"
      >
        <div className="flex items-center gap-2 text-sm text-muted">
          <RxHome size={20} />
          <a href="/" className="hover:text-brand-500  transition">Inicio</a>
          <span className="text-line">/</span>
          <a href="/abrir-chamado" className="hover:text-brand-500 transition">Abrir Chamado</a>
          <span className="text-line">/</span>
          <span className="text-ink font-semibold">Sucesso</span>
        </div>

      
      </motion.div>
    </div>
  )
}
