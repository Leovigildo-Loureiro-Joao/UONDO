import { motion } from 'motion/react'
import { LiaHomeSolid } from 'react-icons/lia'
import { LuListChecks, LuCirclePlus } from 'react-icons/lu'

const actions = [
  {
    label: 'Acompanhar chamado',
    href: '/acompanhar',
    icon: LuListChecks,
    primary: true,
  },
  {
    label: 'Abrir novo chamado',
    href: '/abrir-chamado',
    icon: LuCirclePlus,
    primary: false,
  },
  {
    label: 'Voltar ao início',
    href: '/',
    icon: LiaHomeSolid,
    primary: false,
  },
]

export default function SuccessActions() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.6 }}
      className="flex flex-wrap gap-3"
    >
      {actions.map((action) => {
        const Icon = action.icon
        return (
          <motion.a
            key={action.label}
            href={action.href}
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.98 }}
            className={`inline-flex items-center gap-2.5 px-6 py-3 rounded-xl text-sm font-bold transition-all duration-200 ${
              action.primary
                ? 'bg-carbonlight text-white shadow-lift hover:bg-carbon'
                : 'border border-line bg-white text-ink hover:bg-offwhite hover:border-sage'
            }`}
          >
            <Icon size={16} />
            {action.label}
          </motion.a>
        )
      })}
    </motion.div>
  )
}
