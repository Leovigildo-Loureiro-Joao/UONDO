import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { FiSearch, FiArrowRight, FiClock, FiStar } from 'react-icons/fi'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { chamadoService } from '@/features/chamados/api/chamado.service'
import type { ChamadoResumo } from '@/features/chamados/api/type'

const STEPS = ['Recebido', 'Em triagem', 'Em diagnóstico', 'Aguardando aprovação', 'Em execução', 'Concluído'] as const

function Stepper({ estadoNome }: { estadoNome: string }) {
  const idx = STEPS.findIndex(s => s.toLowerCase() === estadoNome.toLowerCase())
  const current = idx === -1 ? 0 : idx
  return (
    <div className="flex items-center gap-1.5 overflow-x-auto py-2">
      {STEPS.map((step, i) => {
        const done = i <= current
        const isCurrent = i === current
        return (
          <div key={step} className="flex items-center gap-1.5">
            <div className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${done ? 'bg-brand-500 text-white' : 'bg-line text-muted'} ${isCurrent ? 'ring-2 ring-brand-500 ring-offset-2' : ''}`}>
              {i + 1}
            </div>
            <span className={`whitespace-nowrap text-xs font-semibold ${done ? 'text-ink' : 'text-muted'}`}>{step}</span>
            {i < STEPS.length - 1 && <div className={`h-0.5 w-6 ${i < current ? 'bg-brand-500' : 'bg-line'}`} />}
          </div>
        )
      })}
    </div>
  )
}

export default function AcompanharPage() {
  const { user, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [chamados, setChamados] = useState<ChamadoResumo[] | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [filtro, setFiltro] = useState('')
  const [selected, setSelected] = useState<string | null>(null)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  useEffect(() => { 
    if (!isAuthenticated) return
    let cancelled = false
    const load = async () => {
      setLoading(true); setError(null)
      try {
        const list = await chamadoService.listarMeus()
        if (!cancelled) setChamados(list)
      } catch (e: any) {
        const msg = e instanceof Error ? e.message : String(e)
        if (msg.includes('404') || msg.includes('Failed to fetch')) {
          // mock para demo quando backend ainda sem /meus
          if (!cancelled) setChamados([
            { id: '1', codigo: 'UONDO-CH-0001/2026', descricaoProblema: 'Problema de rede no escritório principal - sem internet desde ontem', createdAt: new Date().toISOString(), estado: { nome: 'Em triagem', codigo: 'triagem' }, categoriaProblema: { nome: 'Rede' } },
            { id: '2', codigo: 'UONDO-CH-0007/2026', descricaoProblema: 'Impressora não responde na sala 3', createdAt: new Date(Date.now()-86400000*2).toISOString(), estado: { nome: 'Concluído', codigo: 'concluido' }, categoriaProblema: { nome: 'Hardware' } },
          ] as any)
        } else if (!cancelled) setError(msg)
      } finally { if (!cancelled) setLoading(false) }
    }
    load()
    return () => { cancelled = true }
  }, [isAuthenticated])

  const filtrados = (chamados ?? []).filter(c => {
    const q = filtro.trim().toLowerCase()
    if (!q) return true
    return c.codigo.toLowerCase().includes(q) || c.descricaoProblema.toLowerCase().includes(q) || c.estado.nome.toLowerCase().includes(q)
  })

  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <div className="rounded-2xl bg-white p-8 shadow-soft border border-line text-center">
          <p className="text-sm text-muted">Para proteger seus dados, o acompanhamento exige login com <strong>Google</strong> (precisa ter senha do email).</p>
          <p className="mt-2 text-xs text-muted">Após entrar você verá a lista só aqui — não no modal.</p>
          <button onClick={() => navigate('/')} className="mt-6 rounded-xl bg-carbonlight px-6 py-3 text-sm font-bold text-white">Voltar ao início</button>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[1100px] px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-ink">Meus chamados</h1>
        <p className="text-sm text-muted">Logado como <strong>{user?.email}</strong> via Google • proteção por senha do seu email</p>
      </div>

      <div className="relative mb-4">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
        <input value={filtro} onChange={e=>setFiltro(e.target.value)} placeholder="Pesquisar por código ou descrição..." className="w-full rounded-xl border border-line bg-white pl-10 pr-4 py-3 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20" />
      </div>

      {loading && <div className="flex justify-center py-12"><div className="h-8 w-8 animate-spin rounded-full border-b-2 border-brand-500" /></div>}
      {error && <p className="rounded-xl bg-red-50 border border-red-200 p-3 text-sm text-red-700">{error}</p>}

      {!loading && chamados && filtrados.length===0 && <p className="py-8 text-center text-sm text-muted">Nenhum chamado encontrado.</p>}

      <div className="space-y-3">
        {filtrados.map(c => {
          const isOpen = selected === c.id
          return (
            <motion.div key={c.id} layout className="rounded-2xl border border-line bg-white p-5 shadow-soft">
              <button onClick={()=> setSelected(isOpen?null:c.id)} className="flex w-full items-center gap-4 text-left">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-ink flex items-center gap-2">{c.codigo} <span className="rounded-full bg-brand-500/10 px-2 py-0.5 text-xs font-bold text-brand-700">{c.estado.nome}</span></p>
                  <p className="truncate text-xs text-muted">{c.categoriaProblema.nome} • {c.descricaoProblema}</p>
                  <p className="flex items-center gap-1 text-xs text-muted"><FiClock size={12}/>{new Date(c.createdAt).toLocaleString('pt-PT')}</p>
                </div>
                <FiArrowRight className={`shrink-0 transition ${isOpen?'rotate-90':''}`} />
              </button>
              {isOpen && (
                <motion.div initial={{opacity:0, height:0}} animate={{opacity:1, height:'auto'}} className="mt-4 border-t border-line pt-4">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted">Progresso</p>
                  <Stepper estadoNome={c.estado.nome} />
                  <p className="mt-2 text-xs text-muted">Etapa atual: <strong className="text-ink">{c.estado.nome}</strong>. Sem dashboards — só o acompanhamento deste chamado.</p>
                </motion.div>
              )}
            </motion.div>
          )
        })}
      </div>

      <div className="mt-8 rounded-2xl bg-gradient-to-r from-brand-500 to-brand-700 p-6 text-white">
        <p className="flex items-center gap-2 text-base font-bold"><FiStar /> Se torne oficialmente um cliente</p>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-white/90">Tenha um <strong>painel mais produtivo sem necessidade de formulários extensos</strong>: histórico permanente, abertura em 1 clique, notificações e prioridade. Sua conta Google já está vinculada.</p>
        <Link to={`/auth/sing-up?email=${encodeURIComponent(user?.email ?? '')}`} className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-brand-700 hover:bg-offwhite">
          Criar conta cliente <FiArrowRight />
        </Link>
      </div>
    </div>
  )
}
