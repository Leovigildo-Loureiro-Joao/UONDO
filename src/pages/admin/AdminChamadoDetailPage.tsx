import { useState } from 'react'
import { motion } from 'motion/react'
import { useParams, Link } from 'react-router-dom'
import { LuArrowLeft, LuCheck, LuClock, LuTriangleAlert } from 'react-icons/lu'

const chamadosData = [
  { id: 'UONDO-CH-0001/2026', client: 'Escritório Central', contact: 'João Silva', email: 'joao@central.ao', phone: '+244 923 000 001', service: 'UONDO Network', category: 'Rede', priority: 'Crítica', status: 'Recebido', location: 'Edifício Central, 3º andar', equipamento: 'Router principal', descricao: 'A internet do escritório caiu completamente. Nenhum dispositivo consegue aceder à rede interna ou externa. O problema começou às 9h da manhã.', date: '27/07/2026' },
  { id: 'UONDO-CH-0002/2026', client: 'Clínica Esperança', contact: 'Maria Santos', email: 'maria@clinica.ao', phone: '+244 923 000 002', service: 'UONDO Fix', category: 'Computador', priority: 'Alta', status: 'Em diagnóstico', location: 'Sala de triagem', equipamento: 'Computador da recepção', descricao: 'Computador da recepção não liga. Já foi testada a fonte e parece estar com problema na placa mãe.', date: '26/07/2026' },
  { id: 'UONDO-CH-0003/2026', client: 'Colégio Futuro', contact: 'Ana Pedro', email: 'ana@colegio.ao', phone: '+244 923 000 003', service: 'UONDO Care', category: 'Impressão', priority: 'Média', status: 'Aguardando aprovação', location: 'Sala dos professores', equipamento: 'Impressora HP LaserJet', descricao: 'Impressora não imprime a cores. A tinta preta funciona normalmente mas as cores saem todas distorcidas.', date: '25/07/2026' },
  { id: 'UONDO-CH-0004/2026', client: 'Escritório Central', contact: 'João Silva', email: 'joao@central.ao', phone: '+244 923 000 001', service: 'UONDO Secure', category: 'Software', priority: 'Baixa', status: 'Concluído', location: 'Sala de servidores', equipamento: 'Servidor de backup', descricao: 'Atualização do software de segurança do servidor.', date: '24/07/2026' },
  { id: 'UONDO-CH-0005/2026', client: 'Loja Centro', contact: 'Pedro Lucas', email: 'pedro@loja.ao', phone: '+244 923 000 004', service: 'UONDO Fix', category: 'CCTV', priority: 'Alta', status: 'Em execução', location: 'Loja Centro, entrada principal', equipamento: 'Câmara CCTV #03', descricao: 'Câmara da entrada principal está com imagem desfocada e com interferência. Já foi limpa a lente mas o problema persiste.', date: '27/07/2026' },
]

const statusOptions = ['Recebido', 'Em triagem', 'Diagnóstico agendado', 'Em diagnóstico', 'Aguardando aprovação', 'Em execução', 'Concluído', 'Cancelado']

const statusStyles: Record<string, string> = {
  Recebido: 'bg-red-500/10 text-red-800',
  'Em triagem': 'bg-orange-500/10 text-orange-800',
  'Diagnóstico agendado': 'bg-amber-500/10 text-amber-800',
  'Em diagnóstico': 'bg-amber-500/15 text-amber-800',
  'Aguardando aprovação': 'bg-brand-500/15 text-brand-700',
  'Em execução': 'bg-blue-500/15 text-blue-800',
  Concluído: 'bg-green-500/15 text-green-800',
  Cancelado: 'bg-gray-500/10 text-gray-700',
}

export default function AdminChamadoDetailPage() {
  const { id } = useParams()
  const ticket = chamadosData[Number(id) - 1]
  const [status, setStatus] = useState(ticket?.status || '')
  const [diagnostico, setDiagnostico] = useState('')
  const [intervencao, setIntervencao] = useState('')
  const [recomendacoes, setRecomendacoes] = useState('')

  if (!ticket) {
    return (
      <div className="flex flex-col items-center gap-4 py-16">
        <LuTriangleAlert size={40} className="text-muted" />
        <p className="text-lg font-semibold text-muted">Chamado não encontrado</p>
        <Link to="/admin/chamados" className="text-sm font-semibold text-brand-700 underline">
          Voltar para lista de chamados
        </Link>
      </div>
    )
  }

  const handleSave = () => {
    // TODO: persistir no Supabase
    alert('Estado e intervenção registados com sucesso!')
  }

  return (
    <div className="space-y-4">
      <Link
        to="/admin/chamados"
        className="inline-flex items-center gap-2 text-sm font-semibold text-muted transition hover:text-ink"
      >
        <LuArrowLeft size={16} />
        Voltar para chamados
      </Link>

      <div className="rounded-[1.75rem] border border-line bg-white/75 p-6 shadow-soft backdrop-blur-xl">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">{ticket.id}</p>
            <h2 className="mt-1 text-2xl font-bold text-ink">{ticket.client}</h2>
            <p className="mt-1 text-sm text-muted">{ticket.service} — {ticket.category}</p>
          </div>
          <span className={['inline-flex min-h-10 items-center justify-center rounded-full px-4 py-2 text-sm font-semibold', statusStyles[status]].join(' ')}>
            {status}
          </span>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <div className="rounded-[1.75rem] border border-line bg-white/75 p-6 shadow-soft backdrop-blur-xl">
          <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-brand-700">Dados do solicitante</h3>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div><span className="block text-xs font-semibold text-muted">Contacto</span><span className="text-sm text-ink">{ticket.contact}</span></div>
            <div><span className="block text-xs font-semibold text-muted">Email</span><span className="text-sm text-ink">{ticket.email}</span></div>
            <div><span className="block text-xs font-semibold text-muted">Telefone</span><span className="text-sm text-ink">{ticket.phone}</span></div>
            <div><span className="block text-xs font-semibold text-muted">Localização</span><span className="text-sm text-ink">{ticket.location}</span></div>
          </div>
        </div>

        <div className="rounded-[1.75rem] border border-line bg-white/75 p-6 shadow-soft backdrop-blur-xl">
          <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-brand-700">Detalhes do atendimento</h3>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div><span className="block text-xs font-semibold text-muted">Equipamento</span><span className="text-sm text-ink">{ticket.equipamento}</span></div>
            <div><span className="block text-xs font-semibold text-muted">Prioridade</span><span className="text-sm text-ink font-semibold">{ticket.priority}</span></div>
            <div><span className="block text-xs font-semibold text-muted">Data de abertura</span><span className="text-sm text-ink">{ticket.date}</span></div>
            <div><span className="block text-xs font-semibold text-muted">Serviço</span><span className="text-sm text-ink">{ticket.service}</span></div>
          </div>
        </div>
      </div>

      <div className="rounded-[1.75rem] border border-line bg-white/75 p-6 shadow-soft backdrop-blur-xl">
        <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-brand-700">Descrição do problema</h3>
        <p className="mt-3 text-sm leading-7 text-ink">{ticket.descricao}</p>
      </div>

      <div className="rounded-[1.75rem] border border-line bg-white/75 p-6 shadow-soft backdrop-blur-xl">
        <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-brand-700">Gestão do chamado</h3>

        <div className="mt-4">
          <label className="text-sm font-semibold text-ink">Estado do chamado</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
          >
            {statusOptions.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div className="mt-5">
          <label className="text-sm font-semibold text-ink">Diagnóstico</label>
          <textarea
            value={diagnostico}
            onChange={(e) => setDiagnostico(e.target.value)}
            rows={3}
            placeholder="Descreva o diagnóstico técnico identificado..."
            className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-steel/60 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 resize-y"
          />
        </div>

        <div className="mt-5">
          <label className="text-sm font-semibold text-ink">Intervenção realizada</label>
          <textarea
            value={intervencao}
            onChange={(e) => setIntervencao(e.target.value)}
            rows={3}
            placeholder="Registe a intervenção efectuada..."
            className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-steel/60 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 resize-y"
          />
        </div>

        <div className="mt-5">
          <label className="text-sm font-semibold text-ink">Recomendações</label>
          <textarea
            value={recomendacoes}
            onChange={(e) => setRecomendacoes(e.target.value)}
            rows={2}
            placeholder="Recomendações para o cliente evitar reincidência..."
            className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-steel/60 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 resize-y"
          />
        </div>

        <motion.button
          whileHover={{ scale: 1.02, y: -1 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSave}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-500 px-6 py-3 text-sm font-bold text-white shadow-lift transition hover:bg-brand-600"
        >
          <LuCheck size={18} />
          Registar alterações
        </motion.button>
      </div>

      <div className="rounded-[1.75rem] border border-line bg-white/75 p-6 shadow-soft backdrop-blur-xl">
        <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-brand-700">Histórico do chamado</h3>
        <div className="mt-4 space-y-3">
          <div className="flex items-start gap-3 rounded-xl border border-line bg-brand-50/50 p-3">
            <LuClock className="mt-0.5 text-muted" size={16} />
            <div>
              <p className="text-sm font-semibold text-ink">Chamado recebido</p>
              <p className="text-xs text-muted">27/07/2026 às 09:15 — Automático</p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-xl border border-line bg-brand-50/50 p-3">
            <LuClock className="mt-0.5 text-muted" size={16} />
            <div>
              <p className="text-sm font-semibold text-ink">Classificação de prioridade</p>
              <p className="text-xs text-muted">27/07/2026 às 09:20 — Equipa UONDO</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}