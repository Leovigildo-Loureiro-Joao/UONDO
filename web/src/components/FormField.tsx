import { motion } from 'motion/react'
import { useState } from 'react'
import { FiEye, FiEyeOff } from 'react-icons/fi'
import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'

interface FieldBaseProps {
  labelText: string
  required?: boolean
  error?: string
  invalid?: boolean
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

const baseInputStyles =
  'w-full rounded-lg border bg-white px-4 py-3 text-sm text-ink placeholder:text-steel/60 transition-all duration-200 outline-none'
const normalBorder = ' border-line hover:border-sage focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20'
const errorBorder = ' border-red-400 bg-red-50/40 hover:border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'

export default function FormField({ labelText, required, error, invalid, as = 'input', children, className, ...props }: FormFieldProps) {
  const [showPassword, setShowPassword] = useState(false)

  const isPasswordField = as === 'input' && (props as InputHTMLAttributes<HTMLInputElement>).type === 'password'
  const inputExtraClass = isPasswordField ? ' pr-11' : ''
  const mergedClass = className ? ` ${className}` : ''
  const hasError = !!error || !!invalid
  const borderClass = hasError ? errorBorder : normalBorder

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
        <>
          <select
            className={`${baseInputStyles}${borderClass}${mergedClass}`}
            aria-invalid={hasError}
            {...(props as SelectHTMLAttributes<HTMLSelectElement>)}
          >
            {children}
          </select>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs font-medium text-red-600"
            >
              {error}
            </motion.p>
          )}
        </>
      ) : as === 'textarea' ? (
        <>
          <textarea
            className={`${baseInputStyles} resize-y min-h-[160px]${borderClass}${mergedClass}`}
            aria-invalid={hasError}
            {...(props as TextareaHTMLAttributes<HTMLTextAreaElement>)}
          />
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs font-medium text-red-600"
            >
              {error}
            </motion.p>
          )}
        </>
      ) : isPasswordField ? (
        <>
          <div className="relative w-full">
            <input
              className={`${baseInputStyles}${borderClass}${inputExtraClass}${mergedClass}`}
              aria-invalid={hasError}
              {...(props as InputHTMLAttributes<HTMLInputElement>)}
              type={showPassword ? 'text' : 'password'}
            />
            <button
              type="button"
              tabIndex={-1}
              aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 grid h-8 w-8 place-items-center rounded-md text-steel hover:text-ink hover:bg-black/[0.04] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/20"
            >
              {showPassword ? <FiEyeOff className="h-4 w-4" /> : <FiEye className="h-4 w-4" />}
            </button>
          </div>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs font-medium text-red-600"
            >
              {error}
            </motion.p>
          )}
        </>
      ) : (
        <>
          <input
            className={`${baseInputStyles}${borderClass}${mergedClass}`}
            aria-invalid={hasError}
            {...(props as InputHTMLAttributes<HTMLInputElement>)}
          />
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs font-medium text-red-600"
            >
              {error}
            </motion.p>
          )}
        </>
      )}
    </motion.div>
  )
}
