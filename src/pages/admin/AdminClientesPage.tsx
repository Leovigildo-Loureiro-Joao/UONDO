import { useState } from 'react'
import { motion } from 'motion/react'
import { LuPlus, LuSearch, LuCheck } from 'react-icons/lu'

const clientesIniciais = [
  { id: 1, nome: 'Escritório Central', contacto: 'João Silva', email: 'joao@central.ao', telefone: '+244 923 000 001', localizacao: 'Luanda' },
  { id: 2, nome: 'Clínica Esperança', contacto: 'Maria Santos', email: 'maria@clinica.ao', telefone: '+244 923 000 002', localizacao: 'Luanda' },
  { id: 3, nome: 'Colégio Futuro', contacto: 'Ana Pedro', email: 'ana@colegio.ao', telefone: '+244 923 000 003', localizacao: 'Benguela' },
  { id: 4, nome: 'Loja Centro', contacto: 'Pedro Lucas', email: 'pedro@loja.ao', telefone: '+244 923 000 004', localizacao: 'Luanda' },
]

export default function AdminClientesPage() {
  const [clientes, setClientes] = useState(clientesIniciais)
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ nome: '', contacto: '', email: '', telefone: '', localizacao: '' })

  const filtered = clientes.filter((c) =>
    !search || c.nome.toLowerCase().includes(search.toLowerCase()) || c.contacto.toLowerCase().includes(search.toLowerCase())
  )

  const handleAdd = () => {
    if (!form.nome) return
    setClientes([...clientes, { id: Date.now(), ...form }])
    setForm({ nome: '', contacto: '', email: '', telefone: '', localizacao: '' })
    setShowForm(false)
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
          onClick={() => setShowForm(!showForm)}
          className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-3 text-sm font-bold text-white shadow-lift transition hover:bg-brand-600"
        >
          <LuPlus size={16} />
          Novo cliente
        </motion.button>
      </div>

      {showForm && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-[1.75rem] border border-line bg-white/75 p-6 shadow-soft backdrop-blur-xl"
        >
          <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-brand-700">Novo cliente</h3>
          <div className="mt-4 grid grid-cols-2 gap-x-8 gap-y-4">
            <div>
              <label className="text-sm font-semibold text-ink">Empresa <span className="text-red-500">*</span></label>
              <input type="text" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} placeholder="Nome da empresa" className="mt-1 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-steel/60 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20" />
            </div>
            <div>
              <label className="text-sm font-semibold text-ink">Contacto</label>
              <input type="text" value={form.contacto} onChange={(e) => setForm({ ...form, contacto: e.target.value })} placeholder="Nome do responsável" className="mt-1 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-steel/60 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20" />
            </div>
            <div>
              <label className="text-sm font-semibold text-ink">Email</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="email@empresa.com" className="mt-1 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-steel/60 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20" />
            </div>
            <div>
              <label className="text-sm font-semibold text-ink">Telefone</label>
              <input type="tel" value={form.telefone} onChange={(e) => setForm({ ...form, telefone: e.target.value })} placeholder="+244 900 000 000" className="mt-1 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-steel/60 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20" />
            </div>
            <div>
              <label className="text-sm font-semibold text-ink">Localização</label>
              <input type="text" value={form.localizacao} onChange={(e) => setForm({ ...form, localizacao: e.target.value })} placeholder="Província / município" className="mt-1 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-steel/60 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20" />
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleAdd}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-500 px-6 py-3 text-sm font-bold text-white shadow-lift transition hover:bg-brand-600"
          >
            <LuCheck size={16} />
            Registar cliente
          </motion.button>
        </motion.div>
      )}

      <div className="rounded-[1.75rem] border border-line bg-white/75 p-4 shadow-soft backdrop-blur-xl">
        <div className="grid gap-2">
          {filtered.map((cliente, i) => (
            <motion.div
              key={cliente.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: i * 0.04 }}
              className="grid gap-3 rounded-[1.1rem] border border-line bg-brand-50/70 p-4 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.8fr)_minmax(0,0.6fr)] items-center"
            >
              <div>
                <strong className="text-ink">{cliente.nome}</strong>
              </div>
              <span className="text-sm text-muted">{cliente.contacto}</span>
              <span className="text-sm text-muted">{cliente.email}</span>
              <span className="text-sm text-muted">{cliente.telefone}</span>
              <span className="text-sm text-muted">{cliente.localizacao}</span>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="py-8 text-center text-sm text-muted">Nenhum cliente encontrado.</p>
        )}
      </div>
    </div>
  )
}