import { FiX } from 'react-icons/fi'
import type { ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react';

interface ModalLayoutProps {
  show: boolean
  onClose: () => void
  title: string
  children: ReactNode
}

export const ModalLayout = ({ show, onClose, title, children }: ModalLayoutProps) => {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            "margin":"0"
          }}
          className="fixed h-screen inset-0 bg-black/60 flex items-center justify-center z-50 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold flex items-center gap-2">{title}</h3>
                <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
                  <FiX size={20} />
                </button>
              </div>
              <div className="space-y-4">{children}</div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
