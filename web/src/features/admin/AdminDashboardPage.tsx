// DashboardPage.tsx - Dashboard completo com métricas integradas
import { motion } from 'motion/react'
import { useState, useMemo } from 'react'
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, RadarChart, 
  PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ComposedChart,
  Line,
} from 'recharts'
import { 
  ClockIcon, 
  DocumentTextIcon, CurrencyDollarIcon, CheckCircleIcon,
  ExclamationTriangleIcon, ArrowTrendingUpIcon,
  TrophyIcon, WrenchScrewdriverIcon
} from '@heroicons/react/24/outline'

// ==================== TIPOS ====================
interface Chamado {
  id: string
  codigo: string
  cliente: string
  servico: string
  status: string
  prioridade: string
  responsavel: string
  dataCriacao: string
  dataConclusao?: string
  valor: number
  categoria: string
  tempoAtendimento?: number // em horas
  satisfacao?: number // 1-5
}

interface Orcamento {
  id: string
  chamadoId: string
  valor: number
  status: 'enviado' | 'aprovado' | 'rejeitado' | 'em_analise'
  dataEnvio: string
  dataAprovacao?: string
  servicos: string[]
}

interface Tecnico {
  id: string
  nome: string
  especialidade: string
  chamadosConcluidos: number
  tempoMedio: number
  taxaSucesso: number
  avaliacaoMedia: number
  cargaAtual: number
}

interface ClienteMetric {
  id: string
  nome: string
  tipo: string
  totalChamados: number
  totalGasto: number
  mediaTempo: number
  ultimoChamado: string
  satisfacao: number
}

// ==================== DADOS MOCK AVANÇADOS ====================
const GERAR_CHAMADOS = (quantidade: number): Chamado[] => {
  const statuses = ['Recebido', 'Em triagem', 'Em diagnóstico', 'Aguardando aprovação', 'Em execução', 'Concluído']
  const prioridades = ['Crítica', 'Alta', 'Média', 'Baixa']
  const servicos = ['UONDO Network', 'UONDO Fix', 'UONDO Care', 'UONDO Cloud', 'UONDO Security']
  const categorias = ['Rede', 'Hardware', 'Software', 'Segurança', 'Cloud']
  const clientes = [
    'Escritório Central', 'Clínica Esperança', 'Colégio Futuro', 
    'Loja Tech Center', 'Escola Primária', 'Escritório Regional',
    'Clínica Saúde Total', 'Colégio Moderno', 'Hospital Geral',
    'Universidade Central', 'Banco Nacional', 'Seguros Vida'
  ]
  const tecnicos = ['Carlos', 'Ana', 'Pedro', 'Equipa 1', 'Equipa 2', 'Equipa 3', 'João', 'Maria']
  
  const chamados: Chamado[] = []
  const hoje = new Date()
  
  for (let i = 0; i < quantidade; i++) {
    const data = new Date(hoje)
    data.setDate(data.getDate() - Math.floor(Math.random() * 60))
    
    const status = statuses[Math.floor(Math.random() * statuses.length)]
    const concluido = status === 'Concluído'
    const dataConclusao = concluido ? new Date(data) : undefined
    if (concluido) {
      dataConclusao?.setHours(data.getHours() + Math.floor(Math.random() * 48) + 1)
    }
    
    chamados.push({
      id: `CH-${String(i + 1).padStart(4, '0')}`,
      codigo: `UONDO-CH-${String(i + 1).padStart(4, '0')}/2026`,
      cliente: clientes[Math.floor(Math.random() * clientes.length)],
      servico: servicos[Math.floor(Math.random() * servicos.length)],
      status,
      prioridade: prioridades[Math.floor(Math.random() * prioridades.length)],
      responsavel: tecnicos[Math.floor(Math.random() * tecnicos.length)],
      dataCriacao: data.toISOString(),
      dataConclusao: dataConclusao?.toISOString(),
      valor: concluido ? Math.floor(Math.random() * 300000) + 50000 : 0,
      categoria: categorias[Math.floor(Math.random() * categorias.length)],
      tempoAtendimento: concluido ? Math.floor(Math.random() * 48) + 1 : undefined,
      satisfacao: concluido ? Math.floor(Math.random() * 5) + 1 : undefined
    })
  }
  
  return chamados
}

const TECNICOS: Tecnico[] = [
  { id: '1', nome: 'Carlos', especialidade: 'Redes', chamadosConcluidos: 28, tempoMedio: 2.4, taxaSucesso: 96, avaliacaoMedia: 4.8, cargaAtual: 3 },
  { id: '2', nome: 'Ana', especialidade: 'Hardware', chamadosConcluidos: 22, tempoMedio: 2.1, taxaSucesso: 94, avaliacaoMedia: 4.6, cargaAtual: 2 },
  { id: '3', nome: 'Pedro', especialidade: 'Software', chamadosConcluidos: 18, tempoMedio: 3.2, taxaSucesso: 88, avaliacaoMedia: 4.2, cargaAtual: 4 },
  { id: '4', nome: 'João', especialidade: 'Segurança', chamadosConcluidos: 15, tempoMedio: 2.8, taxaSucesso: 92, avaliacaoMedia: 4.5, cargaAtual: 1 },
  { id: '5', nome: 'Maria', especialidade: 'Cloud', chamadosConcluidos: 12, tempoMedio: 2.0, taxaSucesso: 90, avaliacaoMedia: 4.4, cargaAtual: 2 },
]

// ==================== HOOKS DE MÉTRICAS ====================
const useMetrics = (chamados: Chamado[], orcamentos: Orcamento[]) => {
  return useMemo(() => {
    const hoje = new Date()
    const hojeStr = hoje.toDateString()
    
    // Métricas Básicas
    const totalChamados = chamados.length
    const chamadosHoje = chamados.filter(c => new Date(c.dataCriacao).toDateString() === hojeStr).length
    const chamadosAtivos = chamados.filter(c => !['Concluído'].includes(c.status)).length
    const chamadosConcluidos = chamados.filter(c => c.status === 'Concluído').length
    
    // Métricas de Prioridade
    const criticos = chamados.filter(c => c.prioridade === 'Crítica' && c.status !== 'Concluído').length
    const altaPrioridade = chamados.filter(c => c.prioridade === 'Alta' && c.status !== 'Concluído').length
    
    // Métricas Financeiras
    const receitaTotal = chamados.reduce((acc, c) => acc + (c.valor || 0), 0)
    const receitaMes = chamados
      .filter(c => {
        const data = new Date(c.dataCriacao)
        return data.getMonth() === hoje.getMonth() && data.getFullYear() === hoje.getFullYear()
      })
      .reduce((acc, c) => acc + (c.valor || 0), 0)
    
    const orcamentosEnviados = orcamentos.filter(o => o.status === 'enviado').length
    const orcamentosAprovados = orcamentos.filter(o => o.status === 'aprovado').length
    const taxaAprovacao = orcamentos.length > 0 ? (orcamentosAprovados / orcamentos.length) * 100 : 0
    
    // Métricas de Performance
    const tempoMedioResolucao = chamados
      .filter(c => c.status === 'Concluído' && c.tempoAtendimento)
      .reduce((acc, c) => acc + (c.tempoAtendimento || 0), 0) / (chamados.filter(c => c.status === 'Concluído' && c.tempoAtendimento).length || 1)
    
    const satisfacaoMedia = chamados
      .filter(c => c.satisfacao)
      .reduce((acc, c) => acc + (c.satisfacao || 0), 0) / (chamados.filter(c => c.satisfacao).length || 1)
    
    // Métricas por Status
    const statusDistribution = chamados.reduce((acc, c) => {
      acc[c.status] = (acc[c.status] || 0) + 1
      return acc
    }, {} as Record<string, number>)
    
    // Métricas por Prioridade
    const priorityDistribution = chamados.reduce((acc, c) => {
      acc[c.prioridade] = (acc[c.prioridade] || 0) + 1
      return acc
    }, {} as Record<string, number>)
    
    // Métricas por Categoria
    const categoryDistribution = chamados.reduce((acc, c) => {
      acc[c.categoria] = (acc[c.categoria] || 0) + 1
      return acc
    }, {} as Record<string, number>)
    
    // Métricas por Serviço
    const serviceDistribution = chamados.reduce((acc, c) => {
      acc[c.servico] = (acc[c.servico] || 0) + 1
      return acc
    }, {} as Record<string, number>)
    
    // Métricas Temporais (últimos 7 dias)
    const ultimos7Dias = Array.from({ length: 7 }, (_, i) => {
      const data = new Date(hoje)
      data.setDate(data.getDate() - i)
      const diaStr = data.toDateString()
      return {
        data: data,
        dia: data.toLocaleDateString('pt-PT', { weekday: 'short' }),
        chamados: chamados.filter(c => new Date(c.dataCriacao).toDateString() === diaStr).length,
        concluidos: chamados.filter(c => c.dataConclusao && new Date(c.dataConclusao).toDateString() === diaStr).length
      }
    }).reverse()
    
    // Métricas por Técnico
    const performanceTecnicos = TECNICOS.map(t => ({
      ...t,
      chamadosAtribuidos: chamados.filter(c => c.responsavel === t.nome).length,
      chamadosConcluidos: chamados.filter(c => c.responsavel === t.nome && c.status === 'Concluído').length
    }))
    
    // SLAs e Alertas
    const slaCritico = chamados.filter(c => 
      c.prioridade === 'Crítica' && 
      c.status !== 'Concluído' &&
      new Date(c.dataCriacao).getTime() < new Date().getTime() - 4 * 60 * 60 * 1000 // 4 horas
    ).length
    
    const slaAlta = chamados.filter(c => 
      c.prioridade === 'Alta' && 
      c.status !== 'Concluído' &&
      new Date(c.dataCriacao).getTime() < new Date().getTime() - 24 * 60 * 60 * 1000 // 24 horas
    ).length
    
    return {
      // KPIs Principais
      totalChamados,
      chamadosHoje,
      chamadosAtivos,
      chamadosConcluidos,
      criticos,
      altaPrioridade,
      receitaTotal,
      receitaMes,
      orcamentosEnviados,
      orcamentosAprovados,
      taxaAprovacao,
      tempoMedioResolucao,
      satisfacaoMedia,
      statusDistribution,
      priorityDistribution,
      categoryDistribution,
      serviceDistribution,
      ultimos7Dias,
      performanceTecnicos,
      slaCritico,
      slaAlta,
      // Dados para gráficos
      statusData: Object.entries(statusDistribution).map(([name, value]) => ({ name, value })),
      priorityData: Object.entries(priorityDistribution).map(([name, value]) => ({ name, value })),
      categoryData: Object.entries(categoryDistribution).map(([name, value]) => ({ name, value })),
      serviceData: Object.entries(serviceDistribution).map(([name, value]) => ({ name, value })),
    }
  }, [chamados, orcamentos])
}

// ==================== COMPONENTES ====================

// Card KPI Avançado
const KPICard = ({ 
  label, 
  value, 
  icone, 
  cor = 'brand',
  variacao,
  subtitulo,
  className = ''
}: { 
  label: string
  value: string | number
  icone?: React.ReactNode
  cor?: 'brand' | 'red' | 'amber' | 'green' | 'blue' | 'purple'
  variacao?: number
  subtitulo?: string
  className?: string
}) => {
  const cores = {
    brand: 'bg-brand-500/10 text-brand-700',
    red: 'bg-red-500/10 text-red-700',
    amber: 'bg-amber-500/10 text-amber-700',
    green: 'bg-green-500/10 text-green-700',
    blue: 'bg-blue-500/10 text-blue-700',
    purple: 'bg-purple-500/10 text-purple-700',
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      whileHover={{ y: -3 }}
      className={`rounded-lg border border-line bg-white/75 p-6 shadow-soft backdrop-blur-xl ${className}`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="m-0 text-xs font-bold uppercase tracking-[0.10em] text-muted">
            {label}
          </p>
          <strong className="mt-2 block font-display text-[clamp(1.2rem,2.5vw,2.5rem)] leading-none text-ink">
            {value}
          </strong>
          {subtitulo && (
            <p className="mt-1 text-xs text-muted">{subtitulo}</p>
          )}
          {variacao !== undefined && (
            <div className="mt-2 flex items-center gap-1">
              <span className={`text-xs font-semibold ${variacao >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {variacao >= 0 ? '↑' : '↓'} {Math.abs(variacao)}%
              </span>
              <span className="text-xs text-muted">vs mês anterior</span>
            </div>
          )}
        </div>
        {icone && (
          <span className={`shrink-0 rounded-full ${cores[cor]} p-3`}>
            {icone}
          </span>
        )}
      </div>
    </motion.article>
  )
}

// Badge de Status — cores iguais aos seeds (chamado_estados.data.ts):
// recebido=red, em_triagem=amber, diagnostico_agendado=purple,
// em_diagnostico=violet, aguardando_aprovacao=orange,
// em_execucao=blue, concluido=green, cancelado=gray
const StatusBadge = ({ status }: { status: string }) => {
  const styles: Record<string, string> = {
    'Recebido': 'bg-red-500/15 text-red-800 ring-1 ring-red-500/20',
    'Em triagem': 'bg-amber-500/15 text-amber-800 ring-1 ring-amber-500/20',
    'Diagnóstico agendado': 'bg-purple-500/15 text-purple-800 ring-1 ring-purple-500/20',
    'Em diagnóstico': 'bg-violet-500/15 text-violet-800 ring-1 ring-violet-500/20',
    'Aguardando aprovação': 'bg-orange-500/15 text-orange-800 ring-1 ring-orange-500/20',
    'Em execução': 'bg-blue-500/15 text-blue-800 ring-1 ring-blue-500/20',
    'Concluído': 'bg-green-500/15 text-green-800 ring-1 ring-green-500/20',
    'Cancelado': 'bg-gray-500/15 text-gray-800 ring-1 ring-gray-500/20',
  }

  return (
    <span className={`inline-flex min-h-2 items-center justify-center rounded-full px-3 py-1 text-xs font-semibold ${styles[status] || styles['Recebido']}`}>
      {status}
    </span>
  )
}

// Badge de Prioridade
const PrioridadeBadge = ({ prioridade }: { prioridade: string }) => {
  const styles: Record<string, string> = {
    'Crítica': 'bg-red-600 text-white',
    'Alta': 'bg-orange-500 text-white',
    'Média': 'bg-amber-500 text-white',
    'Baixa': 'bg-green-500 text-white',
  }

  return (
    <span className={`inline-flex min-h-2 items-center justify-center rounded-full px-2 py-0.5 text-xs font-bold ${styles[prioridade] || styles['Média']}`}>
      {prioridade}
    </span>
  )
}

// ==================== DASHBOARD PRINCIPAL ====================
export default function AdminDashboardPage() {
  const [periodo, setPeriodo] = useState<'dia' | 'semana' | 'mes' | 'ano'>('mes')
  // Geração lazy - evita bloquear o import (85 itens com datas random)
  const chamados = useMemo(() => GERAR_CHAMADOS(85), [])
  const orcamentos = useMemo<Orcamento[]>(() => 
    chamados
      .filter(c => c.status === 'Concluído' || c.status === 'Aguardando aprovação')
      .map((c, index) => ({
        id: `ORC-${String(index + 1).padStart(4, '0')}`,
        chamadoId: c.id,
        valor: c.valor || Math.floor(Math.random() * 200000) + 30000,
        status: ['enviado', 'aprovado', 'rejeitado', 'em_analise'][Math.floor(Math.random() * 4)] as Orcamento['status'],
        dataEnvio: c.dataCriacao,
        dataAprovacao: c.dataConclusao,
        servicos: ['Diagnóstico', 'Reparo', 'Instalação', 'Configuração'].slice(0, Math.floor(Math.random() * 3) + 1)
      })), [chamados])
  const metrics = useMetrics(chamados, orcamentos)

  const panelCard = 'rounded-lg border border-line bg-white/75 p-6 shadow-soft backdrop-blur-xl'

  // Cores para gráficos
  const COLORS = ['#6F8373', '#8C928D', '#626A54', '#252A27', '#2F343A', '#efc45e']
  const STATUS_COLORS = {
    'Recebido': '#ef4444',
    'Em triagem': '#f59e0b',
    'Em diagnóstico': '#f59e0b',
    'Aguardando aprovação': '#6F8373',
    'Em execução': '#3b82f6',
    'Concluído': '#22c55e'
  }

  return (
    <div className="space-y-6">
      {/* Cabeçalho com Filtros */}
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink">
            Painel de Controlo UONDO
          </h1>
          <p className="mt-1 text-muted">
            Visão executiva e operacional do suporte técnico
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 rounded-lg border border-line bg-white/75 p-1 shadow-soft">
            {(['dia', 'semana', 'mes', 'ano'] as const).map((p) => (
              <button
                key={p}
                onClick={() => setPeriodo(p)}
                className={`rounded-md px-4 py-2 text-xs font-semibold transition-all ${
                  periodo === p
                    ? 'bg-brand-500 text-white shadow-lift'
                    : 'text-muted hover:bg-brand-50'
                }`}
              >
                {p === 'dia' ? 'Hoje' : p === 'semana' ? 'Semana' : p === 'mes' ? 'Mês' : 'Ano'}
              </button>
            ))}
          </div>
          <button className="rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-white shadow-lift transition-all hover:bg-brand-700">
            + Novo Chamado
          </button>
        </div>
      </header>

      {/* KPIs Principais - Linha 1 */}
      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <KPICard 
          label="Total Chamados" 
          value={metrics.totalChamados} 
          variacao={12}
          icone={<DocumentTextIcon className="h-5 w-5" />}
        />
        <KPICard 
          label="Em Andamento" 
          value={metrics.chamadosAtivos} 
          variacao={8}
          icone={<ClockIcon className="h-5 w-5" />}
          cor="amber"
        />
        <KPICard 
          label="Receita Mês" 
          value={`Kz ${(metrics.receitaMes / 1000).toFixed(1)}K`} 
          variacao={15}
          icone={<CurrencyDollarIcon className="h-5 w-5" />}
          cor="green"
        />
        <KPICard 
          label="Críticos" 
          value={metrics.criticos} 
          variacao={-10}
          icone={<ExclamationTriangleIcon className="h-5 w-5" />}
          cor="red"
        />
        <KPICard 
          label="Satisfação" 
          value={`${(metrics.satisfacaoMedia * 20).toFixed(0)}%`}
          subtitulo={`${metrics.satisfacaoMedia.toFixed(1)} / 5 estrelas`}
          icone={<TrophyIcon className="h-5 w-5" />}
          cor="purple"
        />
      </section>

      {/* KPIs Secundários - Linha 2 */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-line bg-white/75 p-4 shadow-soft">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Concluídos Hoje</p>
              <strong className="mt-1 block text-xl text-ink">{metrics.ultimos7Dias[metrics.ultimos7Dias.length - 1]?.concluidos || 0}</strong>
            </div>
            <CheckCircleIcon className="h-8 w-8 text-green-500" />
          </div>
        </div>
        <div className="rounded-lg border border-line bg-white/75 p-4 shadow-soft">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Taxa Aprovação</p>
              <strong className="mt-1 block text-xl text-ink">{metrics.taxaAprovacao.toFixed(0)}%</strong>
            </div>
            <ArrowTrendingUpIcon className="h-8 w-8 text-brand-500" />
          </div>
        </div>
        <div className="rounded-lg border border-line bg-white/75 p-4 shadow-soft">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Tempo Médio</p>
              <strong className="mt-1 block text-xl text-ink">{metrics.tempoMedioResolucao.toFixed(1)}h</strong>
            </div>
            <ClockIcon className="h-8 w-8 text-amber-500" />
          </div>
        </div>
        <div className="rounded-lg border border-line bg-white/75 p-4 shadow-soft">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">SLA Violados</p>
              <strong className="mt-1 block text-xl text-ink text-red-600">{metrics.slaCritico + metrics.slaAlta}</strong>
            </div>
            <ExclamationTriangleIcon className="h-8 w-8 text-red-500" />
          </div>
        </div>
      </section>

      {/* Gráficos - Linha 1: Evolução e Distribuição */}
      <section className="grid gap-4 lg:grid-cols-3">
        {/* Evolução Temporal */}
        <motion.article
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.36, ease: 'easeOut' }}
          className="col-span-2 rounded-lg border border-line bg-white/75 p-6 shadow-soft backdrop-blur-xl"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="m-0 text-xs font-bold uppercase tracking-[0.16em] text-brand-700">
                Evolução
              </p>
              <h3 className="mt-1 text-lg font-semibold text-ink">
                Chamados e Conclusões (7 dias)
              </h3>
            </div>
          </div>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={metrics.ultimos7Dias}>
                <defs>
                  <linearGradient id="colorChamados" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6F8373" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6F8373" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e6e3" />
                <XAxis dataKey="dia" stroke="#8C928D" fontSize={11} />
                <YAxis stroke="#8C928D" fontSize={11} />
                <Tooltip 
                  contentStyle={{ 
                    background: 'white', 
                    border: '1px solid rgba(37, 42, 39, 0.12)',
                    borderRadius: '8px',
                    boxShadow: '0 1.6rem 4rem rgba(37, 42, 39, 0.14)'
                  }}
                />
                <Bar dataKey="chamados" fill="#6F8373" radius={[4, 4, 0, 0]} name="Novos Chamados" />
                <Bar dataKey="concluidos" fill="#22c55e" radius={[4, 4, 0, 0]} name="Concluídos" />
                <Line type="monotone" dataKey="chamados" stroke="#252A27" strokeWidth={2} dot={false} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </motion.article>

        {/* Distribuição por Serviço */}
        <motion.article
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.36, ease: 'easeOut', delay: 0.05 }}
          className="rounded-lg border border-line bg-white/75 p-6 shadow-soft backdrop-blur-xl"
        >
          <div>
            <p className="m-0 text-xs font-bold uppercase tracking-[0.16em] text-brand-700">
              Serviços
            </p>
            <h3 className="mt-1 text-lg font-semibold text-ink">
              Mais Solicitados
            </h3>
          </div>
          <div className="mt-4 space-y-3">
            {metrics.serviceData
              .sort((a, b) => b.value - a.value)
              .slice(0, 5)
              .map((item, index) => (
                <div key={item.name} className="flex items-center gap-3">
                  <span className="w-32 truncate text-sm text-ink">{item.name}</span>
                  <div className="flex-1 h-2 rounded-full bg-brand-100">
                    <div 
                      className="h-full rounded-full bg-brand-500 transition-all"
                      style={{ 
                        width: `${(item.value / metrics.totalChamados) * 100}%`,
                        backgroundColor: COLORS[index % COLORS.length]
                      }}
                    />
                  </div>
                  <span className="text-xs font-semibold text-muted">{item.value}</span>
                </div>
              ))}
          </div>
        </motion.article>
      </section>

      {/* Gráficos - Linha 2: Status e Prioridade */}
      <section className="grid gap-4 lg:grid-cols-2">
        {/* Distribuição por Status */}
        <motion.article
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.36, ease: 'easeOut' }}
          className="rounded-lg border border-line bg-white/75 p-6 shadow-soft backdrop-blur-xl"
        >
          <div>
            <p className="m-0 text-xs font-bold uppercase tracking-[0.16em] text-brand-700">
              Pipeline
            </p>
            <h3 className="mt-1 text-lg font-semibold text-ink">
              Distribuição por Status
            </h3>
          </div>
          <div className="mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={metrics.statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={70}
                  paddingAngle={2}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  labelLine={{ stroke: '#8C928D', strokeWidth: 1 }}
                >
                  {metrics.statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={Object.values(STATUS_COLORS)[index % Object.values(STATUS_COLORS).length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    background: 'white', 
                    border: '1px solid rgba(37, 42, 39, 0.12)',
                    borderRadius: '8px',
                    boxShadow: '0 1.6rem 4rem rgba(37, 42, 39, 0.14)'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.article>

        {/* Distribuição por Prioridade */}
        <motion.article
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.36, ease: 'easeOut', delay: 0.05 }}
          className="rounded-lg border border-line bg-white/75 p-6 shadow-soft backdrop-blur-xl"
        >
          <div>
            <p className="m-0 text-xs font-bold uppercase tracking-[0.16em] text-brand-700">
              Urgência
            </p>
            <h3 className="mt-1 text-lg font-semibold text-ink">
              Distribuição por Prioridade
            </h3>
          </div>
          <div className="mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={metrics.priorityData} layout="vertical" margin={{ left: 40 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e6e3" />
                <XAxis type="number" stroke="#8C928D" fontSize={11} />
                <YAxis type="category" dataKey="name" stroke="#8C928D" fontSize={11} />
                <Tooltip 
                  contentStyle={{ 
                    background: 'white', 
                    border: '1px solid rgba(37, 42, 39, 0.12)',
                    borderRadius: '8px',
                    boxShadow: '0 1.6rem 4rem rgba(37, 42, 39, 0.14)'
                  }}
                />
                <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                  {metrics.priorityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={['#ef4444', '#f97316', '#f59e0b', '#22c55e'][index % 4]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.article>
      </section>

      {/* Performance dos Técnicos e Alertas */}
      <section className="grid gap-4 xl:grid-cols-[minmax(0,1.45fr)_minmax(320px,0.85fr)]">
        {/* Performance dos Técnicos */}
        <motion.article
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.36, ease: 'easeOut' }}
          className="rounded-lg border border-line bg-white/75 p-6 shadow-soft backdrop-blur-xl"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="m-0 text-xs font-bold uppercase tracking-[0.16em] text-brand-700">
                Performance
              </p>
              <h3 className="mt-1 text-lg font-semibold text-ink">
                Desempenho dos Técnicos
              </h3>
            </div>
            <WrenchScrewdriverIcon className="h-6 w-6 text-brand-500" />
          </div>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={TECNICOS}>
                <PolarGrid stroke="#e2e6e3" />
                <PolarAngleAxis dataKey="nome" stroke="#8C928D" fontSize={11} />
                <PolarRadiusAxis stroke="#8C928D" fontSize={10} domain={[0, 100]} />
                <Radar
                  name="Taxa Sucesso"
                  dataKey="taxaSucesso"
                  stroke="#6F8373"
                  fill="#6F8373"
                  fillOpacity={0.3}
                />
                <Radar
                  name="Avaliação"
                  dataKey="avaliacaoMedia"
                  stroke="#efc45e"
                  fill="#efc45e"
                  fillOpacity={0.2}
                  scale={(v) => v * 20}
                />
                <Tooltip 
                  contentStyle={{ 
                    background: 'white', 
                    border: '1px solid rgba(37, 42, 39, 0.12)',
                    borderRadius: '8px',
                    boxShadow: '0 1.6rem 4rem rgba(37, 42, 39, 0.14)'
                  }}
                />
                <Legend />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
            {TECNICOS.map(t => (
              <div key={t.id} className="flex items-center justify-between rounded-sm bg-brand-50/70 px-3 py-2">
                <span className="font-medium text-ink">{t.nome}</span>
                <span className="text-muted">{t.chamadosConcluidos} ✓</span>
              </div>
            ))}
          </div>
        </motion.article>

        {/* Alertas e Ações */}
        <motion.article
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.36, ease: 'easeOut', delay: 0.05 }}
          className="rounded-lg border border-line bg-white/75 p-6 shadow-soft backdrop-blur-xl"
        >
          <div>
            <p className="m-0 text-xs font-bold uppercase tracking-[0.16em] text-brand-700">
              Alertas Operacionais
            </p>
            <h3 className="mt-1 text-lg font-semibold text-ink">
              Acções Prioritárias
            </h3>
          </div>

          <div className="mt-4 space-y-3">
            {/* Alertas de SLA */}
            {metrics.slaCritico > 0 && (
              <div className="flex items-center gap-3 rounded-[1rem] border border-red-200 bg-red-50/70 p-3">
                <div className="h-2 w-2 shrink-0 rounded-full bg-red-500 animate-pulse" />
                <div>
                  <p className="text-sm font-semibold text-red-800">SLA Crítico Violado</p>
                  <p className="text-xs text-red-600">{metrics.slaCritico} chamados críticos sem resposta há mais de 4h</p>
                </div>
              </div>
            )}
            {metrics.slaAlta > 0 && (
              <div className="flex items-center gap-3 rounded-[1rem] border border-amber-200 bg-amber-50/70 p-3">
                <div className="h-2 w-2 shrink-0 rounded-full bg-amber-500" />
                <div>
                  <p className="text-sm font-semibold text-amber-800">SLA Alta Violado</p>
                  <p className="text-xs text-amber-600">{metrics.slaAlta} chamados de alta prioridade sem resposta há mais de 24h</p>
                </div>
              </div>
            )}

            {/* Alertas Gerais */}
            {[
              { texto: 'Validar chamados críticos pendentes', prioridade: 'alta' },
              { texto: 'Rever orçamentos em análise', prioridade: 'media' },
              { texto: 'Fechar relatórios da semana', prioridade: 'baixa' },
              { texto: 'Atualizar status dos chamados em execução', prioridade: 'media' },
            ].map((alerta, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -5 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + index * 0.06 }}
                className={`flex items-center gap-3 rounded-[1rem] border border-line p-3 ${
                  alerta.prioridade === 'alta' ? 'bg-red-50/70' : 'bg-brand-50/70'
                }`}
              >
                <div className={`h-2 w-2 shrink-0 rounded-full ${alerta.prioridade === 'alta' ? 'bg-red-500' : 'bg-brand-500'}`} />
                <p className="flex-1 text-sm text-ink">{alerta.texto}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <button className="rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-white shadow-lift transition-all hover:bg-brand-700">
              + Novo Chamado
            </button>
            <button className="rounded-full border border-line bg-white/50 px-4 py-2 text-sm font-semibold text-ink transition-all hover:bg-brand-50">
              Ver Todos
            </button>
          </div>
        </motion.article>
      </section>

      {/* Últimos Chamados */}
      <motion.article
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.36, ease: 'easeOut' }}
        className="rounded-lg border border-line bg-white/75 p-6 shadow-soft backdrop-blur-xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="m-0 text-xs font-bold uppercase tracking-[0.16em] text-brand-700">
              Últimos chamados
            </p>
            <h3 className="mt-1 text-lg font-semibold text-ink">
              Fila Prioritária
            </h3>
          </div>
          <span className="rounded-full bg-brand-500/10 px-4 py-2 text-xs font-semibold text-brand-700">
            {metrics.chamadosAtivos} activos
          </span>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line">
                <th className="pb-3 text-xs font-bold uppercase tracking-[0.05em] text-muted">Chamado</th>
                <th className="pb-3 text-xs font-bold uppercase tracking-[0.05em] text-muted">Cliente</th>
                <th className="pb-3 text-xs font-bold uppercase tracking-[0.05em] text-muted">Serviço</th>
                <th className="pb-3 text-xs font-bold uppercase tracking-[0.05em] text-muted">Status</th>
                <th className="pb-3 text-xs font-bold uppercase tracking-[0.05em] text-muted">Prioridade</th>
                <th className="pb-3 text-xs font-bold uppercase tracking-[0.05em] text-muted">Responsável</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {chamados
                .filter(c => c.status !== 'Concluído')
                .slice(0, 6)
                .map((ticket) => (
                  <motion.tr
                    key={ticket.id}
                    whileHover={{ backgroundColor: 'rgba(111, 131, 115, 0.04)' }}
                    className="h-14 transition-colors"
                  >
                    <td className="py-2">
                      <p className="m-0 text-xs text-muted">{ticket.codigo}</p>
                    </td>
                    <td>
                      <p className="text-sm font-medium text-ink">{ticket.cliente}</p>
                    </td>
                    <td>
                      <p className="text-sm text-muted">{ticket.servico}</p>
                    </td>
                    <td>
                      <StatusBadge status={ticket.status} />
                    </td>
                    <td>
                      <PrioridadeBadge prioridade={ticket.prioridade} />
                    </td>
                    <td>
                      <p className="text-sm text-muted">{ticket.responsavel}</p>
                    </td>
                  </motion.tr>
                ))}
            </tbody>
          </table>
        </div>
      </motion.article>
    </div>
  )
}