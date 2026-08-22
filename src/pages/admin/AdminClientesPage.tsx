import { useState } from 'react'
import { motion } from 'motion/react'
import { LuPlus, LuSearch } from 'react-icons/lu'
import { ModalLayout } from '../../layouts/public/ModalLayout'
import NovoClienteForm, { type ClienteFormState } from '../../components/clientes/NovoClienteForm'

const clientesIniciais = [
  { id: 1, nome: 'Escritório Central', contacto: 'João Silva', email: 'joao@central.ao', telefone: '+244 923 000 001', localizacao: 'Luanda' },
  { id: 2, nome: 'Clínica Esperança', contacto: 'Maria Santos', email: 'maria@clinica.ao', telefone: '+244 923 000 002', localizacao: 'Luanda' },
  { id: 3, nome: 'Colégio Futuro', contacto: 'Ana Pedro', email: 'ana@colegio.ao', telefone: '+244 923 000 003', localizacao: 'Benguela' },
  { id: 4, nome: 'Loja Centro', contacto: 'Pedro Lucas', email: 'pedro@loja.ao', telefone: '+244 923 000 004', localizacao: 'Luanda' },
]

const EMPTY_FORM: ClienteFormState = { nome: '', contacto: '', email: '', telefone: '', localizacao: '' }

export default function AdminClientesPage() {
  const [clientes, setClientes] = useState(clientesIniciais)
  const [search, setSearch] = useState('')
  const [modalCli, setModalCli] = useState(false)
  const [form, setForm] = useState<ClienteFormState>(EMPTY_FORM)

  const filtered = clientes.filter((c) =>
    !search || c.nome.toLowerCase().includes(search.toLowerCase()) || c.contacto.toLowerCase().includes(search.toLowerCase())
  )

  const handleChange = (field: keyof ClienteFormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleAdd = () => {
    if (!form.nome.trim()) return
    setClientes((prev) => [...prev, { id: Date.now(), ...form }])
    setForm(EMPTY_FORM)
    setModalCli(false)
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <LuSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={16} />
          <input
            type="text"
            placeholder="Buscar cliente..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-line bg-white py-3 pl-10 pr-4 text-sm text-ink placeholder:text-steel/60 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
          />
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setModalCli(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-3 text-sm font-bold text-white shadow-lift transition hover:bg-brand-600"
        >
          <LuPlus size={16} />
          Novo cliente
        </motion.button>
      </div>

      <ModalLayout show={modalCli} onClose={() => setModalCli(false)} title="Novo cliente">
        <NovoClienteForm form={form} onChange={handleChange} onSubmit={handleAdd} />
      </ModalLayout>

      <div className="rounded-sm border border-line bg-white/75 p-4 shadow-soft backdrop-blur-xl">
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line">
                <th className="pb-3 text-xs font-bold uppercase tracking-[0.05em] text-muted">Nome</th>
                <th className="pb-3 text-xs font-bold uppercase tracking-[0.05em] text-muted">Contacto</th>
                <th className="pb-3 text-xs font-bold uppercase tracking-[0.05em] text-muted">Email</th>
                <th className="pb-3 text-xs font-bold uppercase tracking-[0.05em] text-muted">Telefone</th>
                <th className="pb-3 text-xs font-bold uppercase tracking-[0.05em] text-muted">localizacao</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filtered
                .map((cliente) => (
                  <motion.tr
                    key={cliente.id}
                    whileHover={{ backgroundColor: 'rgba(111, 131, 115, 0.04)' }}
                    className="h-14 transition-colors"
                  >
                    <td className="py-2">
                      <p className="m-0 text-xs text-muted">{cliente.nome}</p>
                    </td>
                    <td>
                      <p className="text-sm font-medium text-ink">{cliente.contacto}</p>
                    </td>
                    <td>
                      <p className="text-sm text-muted">{cliente.email}</p>
                    </td>
                    <td>
                      <p className="text-sm text-muted">{cliente.telefone}</p>
                    </td>
                    <td>
                      <p className="text-sm text-muted">{cliente.localizacao}</p>
                    </td>
                  </motion.tr>
                ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <p className="py-8 text-center text-sm text-muted">Nenhum cliente encontrado.</p>
        )}
      </div>
    </div>
  )
}
