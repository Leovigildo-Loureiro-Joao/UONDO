import { motion } from 'motion/react'
import { LuFileText, LuUser, LuBuilding2, LuHeadset, LuLayers, LuSignal, LuMapPin, LuCalendar } from 'react-icons/lu'

interface SummaryItem {
  icon: React.ElementType
  label: string
  value: string
}



export default function TicketSummary({state}:any) {

  const items: SummaryItem[] = [
    { icon: LuUser, label: 'Solicitante', value: state.solicitante },
    { icon: LuBuilding2, label: 'Empresa', value: state.empresa },
    { icon: LuHeadset, label: 'Tipo de atendimento', value: state.tipoAtendimento },
    { icon: LuMapPin, label: 'Localização', value: state.localizacao },
    { icon: LuCalendar, label: 'Data de envio', value: state.dataEnvio },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.35 }}
      className="bg-white rounded-2xl  p-6 flex flex-col gap-5"
    >
      <div className="flex items-center gap-3 pb-3 border-b border-line">
        <div className="flex items-center justify-center w-9 h-9 rounded-full bg-carbonlight/10 text-carbonlight">
          <LuFileText size={18} />
        </div>
        <h2 className="text-lg font-bold text-ink">Resumo do chamado</h2>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {items.map((item, i) => {
          const Icon = item.icon
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.4 + i * 0.05 }}
              className={`flex items-start gap-3 ${i === items.length - 1 ? 'col-span-2' : ''}`}
            >
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-offwhite text-steel mt-0.5">
                <Icon size={16} />
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-muted">{item.label}</span>
                <strong className="text-sm font-semibold text-ink">{item.value}</strong>
              </div>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
