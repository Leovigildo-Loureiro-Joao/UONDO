import { motion } from 'motion/react'

interface ProtocolBoxProps {
  protocol: string
}

export default function ProtocolBox({ protocol }: ProtocolBoxProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.3 }}
      className="flex items-center justify-between bg-offwhite rounded-xl w-min flex-col min-w-52 px-5 py-4"
    >
      <span className="text-base text-carbon font-semibold ">Protocolo do chamado</span>
      <strong className="text-4xl font-bold text-carbonlight">{protocol}</strong>
    </motion.div>
  )
}
