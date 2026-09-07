import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import type { IconType } from 'react-icons'

interface TicketBlockProps {
  stepNumber: number 
  title: string
  icon: IconType
  children: ReactNode
}

export default function TicketBlock({ stepNumber, title, icon: Icon, children }: TicketBlockProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: stepNumber * 0.08 }}
      className="flex flex-col"
    >
      <div className="flex items-center gap-4 mb-5">
        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-carbonlight/10 text-carbonlight">
          <Icon size={22} />
        </div>
        <h2 className="text-xl font-bold text-ink">
          {stepNumber}. {title}
        </h2>
      </div>

      <div className="ml-16 pb-6 border-b border-line">{children}</div>
    </motion.article>
  )
}
