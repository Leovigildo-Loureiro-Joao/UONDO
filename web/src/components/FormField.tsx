import { motion } from 'motion/react'
import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'

interface FieldBaseProps {
  labelText: string
  required?: boolean 
}

interface InputFieldProps extends FieldBaseProps, InputHTMLAttributes<HTMLInputElement> {
  as?: 'input'
}

interface SelectFieldProps extends FieldBaseProps, SelectHTMLAttributes<HTMLSelectElement> {
  as: 'select'
  children: React.ReactNode
}

interface TextareaFieldProps extends FieldBaseProps, TextareaHTMLAttributes<HTMLTextAreaElement> {
  as: 'textarea'
  children?: React.ReactNode
}

type FormFieldProps = InputFieldProps | SelectFieldProps | TextareaFieldProps

const inputStyles =
  'w-full rounded-lg border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-steel/60 transition-all duration-200 hover:border-sage focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none'

export default function FormField({ labelText, required, as = 'input', children,className, ...props }: FormFieldProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3 }}
      className="flex flex-col gap-2 flex-1 min-w-[180px] w-full"
    >
      <label className="text-sm font-semibold text-ink">
        {labelText} {required && <span className="text-red-500">*</span>}
      </label>
      {as === 'select' ? (
        <select className={inputStyles} {...(props as SelectHTMLAttributes<HTMLSelectElement>)}>
          {children}
        </select>
      ) : as === 'textarea' ? (
        <textarea className={`${inputStyles} resize-y min-h-[160px]`} {...(props as TextareaHTMLAttributes<HTMLTextAreaElement>)} />
      ) : (
        <input className={inputStyles} {...(props as InputHTMLAttributes<HTMLInputElement>)} />
      )}
    </motion.div>
  )
}
