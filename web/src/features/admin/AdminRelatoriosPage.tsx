import { motion } from 'motion/react'
import { LuFileText, LuDownload } from 'react-icons/lu'

const relatorios = [
  { id: 'REL-001/2026', chamado: 'UONDO-CH-0004/2026', cliente: 'Escritório Central', servico: 'UONDO Secure', tecnico: 'Equipa 3', data: '24/07/2026', status: 'Concluído' },
  { id: 'REL-002/2026', chamado: 'UONDO-CH-0003/2026', cliente: 'Colégio Futuro', servico: 'UONDO Care', tecnico: 'Equipa 2', data: '25/07/2026', status: 'Pendente' },
]

export default function AdminRelatoriosPage() {
  return (
    <div className="space-y-4">
      <div className="rounded-[1.75rem] border border-line bg-white/75 p-4 shadow-soft backdrop-blur-xl">
        <div className="grid gap-2">
          {relatorios.map((rel, i) => (
            <motion.div
              key={rel.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: i * 0.04 }}
              className="grid gap-3 rounded-[1.1rem] border border-line bg-brand-50/70 p-4 xl:grid-cols-[minmax(0,0.6fr)_minmax(0,1.1fr)_minmax(0,0.8fr)_auto_minmax(0,0.6fr)_auto] items-center"
            >
              <span className="text-xs font-semibold text-muted">{rel.id}</span>
              <div>
                <p className="m-0 text-xs text-muted">{rel.chamado}</p>
                <strong className="mt-0.5 block text-ink">{rel.cliente}</strong>
              </div>
              <span className="text-sm text-muted">{rel.servico}</span>
              <span className="text-sm text-muted">{rel.tecnico}</span>
              <span className="text-sm text-muted">{rel.data}</span>
              <div className="flex items-center gap-2">
                <span className={[
                  'inline-flex min-h-7 items-center justify-center rounded-full px-3 py-1 text-xs font-semibold',
                  rel.status === 'Concluído' ? 'bg-green-500/15 text-green-800' : 'bg-amber-500/15 text-amber-800',
                ].join(' ')}>
                  {rel.status}
                </span>
                <button className="rounded-lg border border-line bg-white p-2 text-muted transition hover:bg-brand-50 hover:text-brand-700">
                  <LuDownload size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="rounded-[1.75rem] border border-line bg-white/75 p-6 shadow-soft backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-50">
            <LuFileText className="text-2xl text-brand-500" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-ink">Relatórios de atendimento</h3>
            <p className="text-sm text-muted">Os relatórios são gerados automaticamente quando um chamado é concluído com diagnóstico e intervenção registados.</p>
          </div>
        </div>
      </div>
    </div>
  )
}