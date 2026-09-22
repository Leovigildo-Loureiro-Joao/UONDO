import { ChevronDownIcon } from "@heroicons/react/24/outline"
import  { motion } from "motion/react"
import { useState } from "react"

export const SecaoConfiguracao = ({
  titulo,
  icone,
  children,
  descricao
}: {
  titulo: string
  icone?: React.ReactNode
  children: React.ReactNode
  descricao?: string
}) => {
  const [expandido, setExpandido] = useState(true)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-lg border border-line bg-white/75 shadow-soft"
    >
      <button
        onClick={() => setExpandido(!expandido)}
        className="flex w-full items-center justify-between rounded-t-lg p-4 hover:bg-brand-50/50"
      >
        <div className="flex items-center gap-3">
          {icone && <span className="text-brand-500">{icone}</span>}
          <div className="text-left">
            <h3 className="font-semibold text-ink">{titulo}</h3>
            {descricao && <p className="text-sm text-muted">{descricao}</p>}
          </div>
        </div>
        <ChevronDownIcon
          className={`h-5 w-5 text-muted transition-transform ${expandido ? 'rotate-180' : ''}`}
        />
      </button>
      {expandido && (
        <div className="border-t border-line p-4">{children}</div>
      )}
    </motion.div>
  )
}