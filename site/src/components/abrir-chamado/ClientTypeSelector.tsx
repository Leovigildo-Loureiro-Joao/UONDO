import { useState } from 'react'
import { motion } from 'motion/react'
import { LuCrown } from 'react-icons/lu'
import { BiSupport } from 'react-icons/bi'

const clientTypes = [ 
  {
    id: 'remoto',
    value: 'remoto',
    label: 'Resolver à distância (recomendado)',
    description: 'Acesso remoto seguro — mais rápido e sem deslocação',
    icon: BiSupport,
    activeBg: 'bg-carbonlight',
    activeText: 'text-white',
    inactiveBg: 'bg-carbonlight/20',
    inactiveText: 'text-carbonlight',
  },
  {
    id: 'presencial',
    value: 'presencial',
    label: 'Preciso de técnico no local',
    description: 'Deslocação agendada — ideal quando é hardware/rede',
    icon: LuCrown,
    activeBg: 'bg-steel/30',
    activeText: 'text-ink',
    inactiveBg: 'bg-steel/10',
    inactiveText: 'text-steel',
  },
]

export default function ClientTypeSelector() {
  const [selected, setSelected] = useState('remoto')

  return (
    <div className="flex w-full gap-4">
      {clientTypes.map((type) => {
        const isActive = selected === type.id
        const Icon = type.icon

        return (
          <motion.label
            key={type.id}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            className={`relative flex items-center gap-4 flex-1 cursor-pointer rounded-xl border-2 p-5 transition-all duration-200 ${
              isActive
                ? 'border-carbonlight bg-carbonlight/5 shadow-lift'
                : 'border-line bg-white hover:border-sage/50'
            }`}
          >
            <input
              type="radio"
              name="preferenciaAtendimento"
              value={type.value}
              checked={isActive}
              onChange={() => setSelected(type.id)}
              className="sr-only"
            />
            <div
              className={`flex items-center justify-center w-12 h-12 rounded-full transition-colors duration-200 ${
                isActive ? type.activeBg + ' ' + type.activeText : type.inactiveBg + ' ' + type.inactiveText
              }`}
            >
              <Icon size={22} />
            </div>
            <div className="flex flex-col">
              <span className="text-base font-bold text-ink">{type.label}</span>
              <span className="text-sm text-muted">{type.description}</span>
            </div>
            {isActive && (
              <motion.div
                layoutId="clientIndicator"
                className="absolute top-3 right-3 w-2.5 h-2.5 rounded-full bg-carbonlight"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
          </motion.label>
        )
      })}
    </div>
  )
}
