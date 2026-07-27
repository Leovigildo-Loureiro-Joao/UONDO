import { useState } from 'react'
import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { LuSearch, LuFilter, LuChevronRight } from 'react-icons/lu'

const chamados = [
  { id: 'UONDO-CH-0001/2026', client: 'Escritório Central', service: 'UONDO Network', status: 'Recebido', priority: 'Crítica', date: '27/07/2026', assignee: 'Equipa 1' },
  { id: 'UONDO-CH-0002/2026', client: 'Clínica Esperança', service: 'UONDO Fix', status: 'Em diagnóstico', priority: 'Alta', date: '26/07/2026', assignee: 'Carlos' },
  { id: 'UONDO-CH-0003/2026', client: 'Colégio Futuro', service: 'UONDO Care', status: 'Aguardando aprovação', priority: 'Média', date: '25/07/2026', assignee: 'Equipa 2' },
  { id: 'UONDO-CH-0004/2026', client: 'Escritório Central', service: 'UONDO Secure', status: 'Concluído', priority: 'Baixa', date: '24/07/2026', assignee: 'Equipa 3' },
  { id: 'UONDO-CH-0005/2026', client: 'Loja Centro', service: 'UONDO Fix', status: 'Em execução', priority: 'Alta', date: '27/07/2026', assignee: 'Carlos' },
]

const statusStyles: Record<string, string> = {
  Recebido: 'bg-red-500/10 text-red-800 ring-1 ring-red-500/15',
  'Em diagnóstico': 'bg-amber-500/15 text-amber-800 ring-1 ring-amber-500/20',
  'Aguardando aprovação': 'bg-brand-500/15 text-brand-700 ring-1 ring-brand-500/15',
  'Em execução': 'bg-blue-500/15 text-blue-800 ring-1 ring-blue-500/20',
  Concluído: 'bg-green-500/15 text-green-800 ring-1 ring-green-500/20',
}

const priorityStyles: Record<string, string> = {
  Crítica: 'text-red-700 font-bold',
  Alta: 'text-amber-700 font-semibold',
  Média: 'text-ink',
  Baixa: 'text-muted',
}

export default function AdminChamadosPage() {
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('')

  const filtered = chamados.filter((c) => {
    const matchSearch = !search || c.client.toLowerCase().includes(search.toLowerCase()) || c.id.toLowerCase().includes(search.toLowerCase())
    const matchStatus = !filterStatus || c.status === filterStatus
    return matchSearch && matchStatus
  })

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <LuSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={16} />
          <input
            type="text"
            placeholder="Buscar por código ou cliente..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-line bg-white py-3 pl-10 pr-4 text-sm text-ink placeholder:text-steel/60 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
          />
        </div>
        <div className="relative">
          <LuFilter className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={14} />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="rounded-xl border border-line bg-white py-3 pl-10 pr-8 text-sm text-ink outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 appearance-none"
          >
            <option value="">Todos os estados</option>
            <option value="Recebido">Recebido</option>
            <option value="Em diagnóstico">Em diagnóstico</option>
            <option value="Aguardando aprovação">Aguardando aprovação</option>
            <option value="Em execução">Em execução</option>
            <option value="Concluído">Concluído</option>
          </select>
        </div>
      </div>

      <div className="rounded-[1.75rem] border border-line bg-white/75 p-4 shadow-soft backdrop-blur-xl">
        <div className="grid gap-2">
          {filtered.map((ticket, i) => (
            <motion.div
              key={ticket.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: i * 0.04 }}
            >
              <Link
                to={`/admin/chamados/${i + 1}`}
                className="grid gap-3 rounded-[1.1rem] border border-line bg-brand-50/70 p-4 transition hover:-translate-y-0.5 hover:shadow-md xl:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)_auto_auto_minmax(0,0.6fr)_auto] items-center"
              >
                <div>
                  <p className="m-0 text-xs text-muted">{ticket.id}</p>
                  <strong className="mt-0.5 block text-ink">{ticket.client}</strong>
                </div>
                <span className="text-sm text-muted">{ticket.service}</span>
                <span className={['inline-flex min-h-8 items-center justify-center rounded-full px-3 py-1 text-xs font-semibold', statusStyles[ticket.status]].join(' ')}>
                  {ticket.status}
                </span>
                <span className={['text-sm', priorityStyles[ticket.priority]].join(' ')}>
                  {ticket.priority}
                </span>
                <span className="text-sm text-muted">{ticket.date}</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted">{ticket.assignee}</span>
                  <LuChevronRight className="text-muted" size={16} />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="py-8 text-center text-sm text-muted">Nenhum chamado encontrado.</p>
        )}
      </div>
    </div>
  )
}