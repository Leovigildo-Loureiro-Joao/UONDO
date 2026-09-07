import { motion } from 'motion/react'
import { LuCheck } from 'react-icons/lu'
import FormField from '../../features/chamados/components/abrir-chamado/FormField'
import type {  NovoClienteFormProps } from './cliente.type'
import { clienteNewFieldsForm as clienteFields } from './cliente.content'
 

export default function NovoClienteForm({ form, onChange, onSubmit }: NovoClienteFormProps) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit()
      }}
      className="flex flex-col gap-6"
    >
      <div className="grid grid-cols-2 gap-x-8 gap-y-4">
        {clienteFields.map((field) => (
          <FormField
            key={field.name}
            labelText={field.label}
            name={field.name}
            type={field.type}
            placeholder={field.placeholder}
            required={field.required}
            value={form[field.name]}
            onChange={(e) => onChange(field.name, e.target.value)}
          />
        ))}
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        type="submit"
        className="inline-flex items-center gap-2 self-start rounded-xl bg-brand-500 px-6 py-3 text-sm font-bold text-white shadow-lift transition hover:bg-brand-600"
      >
        <LuCheck size={16} />
        Registar cliente
      </motion.button>
    </form>
  )
}
