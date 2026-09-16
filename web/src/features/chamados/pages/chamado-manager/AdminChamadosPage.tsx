// ChamadosPage.tsx - Tela completa de gestão de chamados
import { motion } from 'motion/react'
import { useState, useEffect, useMemo } from 'react'
import { 
  PlusIcon, MagnifyingGlassIcon, FunnelIcon, 
  XMarkIcon, ChevronDownIcon, ChevronUpIcon,
  DocumentTextIcon, ClockIcon, UserIcon,
  PaperClipIcon, CalendarIcon, CheckCircleIcon,
  ExclamationTriangleIcon, PencilIcon, TrashIcon,
  EyeIcon, ArrowPathIcon, EnvelopeIcon, PhoneIcon
} from '@heroicons/react/24/outline'
import { catalogoService } from '@/services/catalogos/catalogos.service'
import { type Type } from '@/services/catalogos/type';


// ==================== TIPOS ====================
interface Chamado {
  id: string
  codigo: string
  cliente: string
  clienteId: string
  servico: string
  servicoId: string
  categoria: string
  categoriaId: string
  status: string
  statusId: string
  prioridade: string
  prioridadeId: string
  responsavel: string
  responsavelId: string
  descricao: string
  dataCriacao: string
  dataAtualizacao: string
  dataConclusao?: string
  valor: number
  anexos: string[]
  historico: HistoricoEvento[]
  tempoAtendimento?: number
  satisfacao?: number
  tags: string[]
}

interface HistoricoEvento {
  id: string
  data: string
  autor: string
  evento: string
  descricao: string
  dadosAnteriores?: any
  dadosNovos?: any
}

interface FiltrosChamado {
  status: string[]
  prioridade: string[]
  servico: string[]
  categoria: string[]
  responsavel: string[]
  dataInicio?: string
  dataFim?: string
  busca: string
}



// ==================== COMPONENTES ====================

// Modal de Criação/Edição
const ModalChamado = ({ 
  isOpen, 
  onClose, 
  chamado,
  onSave 
}: { 
  isOpen: boolean
  onClose: () => void
  chamado?: Chamado
  onSave: (data: Partial<Chamado>) => void
}) => {
  const [formData, setFormData] = useState<Partial<Chamado>>({
    cliente: '',
    servico: '',
    categoria: '',
    prioridade: 'Média',
    descricao: '',
    responsavel: ''
  })

  useEffect(() => {
    if (chamado) {
      setFormData(chamado)
    }
  }, [chamado])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl bg-white p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-line pb-4">
          <h2 className="font-display text-xl font-bold text-ink">
            {chamado ? 'Editar Chamado' : 'Novo Chamado'}
          </h2>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-muted hover:bg-brand-50 hover:text-ink"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        <form className="mt-4 space-y-4" onSubmit={(e) => {
          e.preventDefault()
          onSave(formData)
        }}>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold text-ink">Cliente *</label>
              <select
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                value={formData.cliente}
                onChange={(e) => setFormData({ ...formData, cliente: e.target.value })}
                required
              >
                <option value="">Selecione...</option>
                <option value="Escritório Central">Escritório Central</option>
                <option value="Clínica Esperança">Clínica Esperança</option>
                <option value="Colégio Futuro">Colégio Futuro</option>
                <option value="Loja Tech Center">Loja Tech Center</option>
                <option value="Escola Primária">Escola Primária</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-ink">Serviço *</label>
              <select
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                value={formData.servico}
                onChange={(e) => setFormData({ ...formData, servico: e.target.value })}
                required
              >
                <option value="">Selecione...</option>
                <option value="UONDO Network">UONDO Network</option>
                <option value="UONDO Fix">UONDO Fix</option>
                <option value="UONDO Care">UONDO Care</option>
                <option value="UONDO Cloud">UONDO Cloud</option>
                <option value="UONDO Security">UONDO Security</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-ink">Categoria</label>
              <select
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                value={formData.categoria}
                onChange={(e) => setFormData({ ...formData, categoria: e.target.value })}
              >
                <option value="">Selecione...</option>
                <option value="Rede">Rede</option>
                <option value="Hardware">Hardware</option>
                <option value="Software">Software</option>
                <option value="Segurança">Segurança</option>
                <option value="Cloud">Cloud</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-ink">Prioridade *</label>
              <select
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                value={formData.prioridade}
                onChange={(e) => setFormData({ ...formData, prioridade: e.target.value })}
                required
              >
                <option value="Crítica">⚠️ Crítica</option>
                <option value="Alta">🔶 Alta</option>
                <option value="Média">🟡 Média</option>
                <option value="Baixa">🟢 Baixa</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-ink">Técnico Responsável</label>
              <select
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                value={formData.responsavel}
                onChange={(e) => setFormData({ ...formData, responsavel: e.target.value })}
              >
                <option value="">Não atribuído</option>
                <option value="Carlos">Carlos</option>
                <option value="Ana">Ana</option>
                <option value="Pedro">Pedro</option>
                <option value="Equipa 1">Equipa 1</option>
                <option value="Equipa 2">Equipa 2</option>
                <option value="Equipa 3">Equipa 3</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-ink">Descrição do Problema *</label>
              <textarea
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                rows={4}
                value={formData.descricao}
                onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
                required
                placeholder="Descreva detalhadamente o problema..."
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-line pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-line px-6 py-2 text-sm font-semibold text-ink hover:bg-brand-50"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="rounded-lg bg-brand-500 px-6 py-2 text-sm font-semibold text-white shadow-lift hover:bg-brand-700"
            >
              {chamado ? 'Salvar Alterações' : 'Criar Chamado'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}

// Badge de Status
const StatusBadge = ({ status }: { status: string }) => {
  const styles: Record<string, string> = {
    'Recebido': 'bg-red-500/10 text-red-800 ring-1 ring-red-500/15',
    'Em triagem': 'bg-amber-500/15 text-amber-800 ring-1 ring-amber-500/20',
    'Em diagnóstico': 'bg-amber-500/15 text-amber-800 ring-1 ring-amber-500/20',
    'Aguardando aprovação': 'bg-brand-500/15 text-brand-700 ring-1 ring-brand-500/15',
    'Em execução': 'bg-blue-500/15 text-blue-800 ring-1 ring-blue-500/15',
    'Concluído': 'bg-green-500/15 text-green-800 ring-1 ring-green-500/15',
  }

  const icons: Record<string, React.ReactNode> = {
    'Recebido': <ExclamationTriangleIcon className="mr-1 h-3 w-3" />,
    'Em triagem': <ClockIcon className="mr-1 h-3 w-3" />,
    'Em diagnóstico': <ClockIcon className="mr-1 h-3 w-3" />,
    'Aguardando aprovação': <ClockIcon className="mr-1 h-3 w-3" />,
    'Em execução': <ClockIcon className="mr-1 h-3 w-3" />,
    'Concluído': <CheckCircleIcon className="mr-1 h-3 w-3" />,
  }

  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${styles[status] || styles['Recebido']}`}>
      {icons[status]}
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
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-bold ${styles[prioridade] || styles['Média']}`}>
      {prioridade}
    </span>
  )
}

// Timeline do Histórico
const HistoricoTimeline = ({ historico }: { historico: HistoricoEvento[] }) => {
  return (
    <div className="flow-root">
      <ul className="-mb-8">
        {historico.map((evento, index) => (
          <li key={evento.id}>
            <div className="relative pb-8">
              {index < historico.length - 1 && (
                <span className="absolute left-4 top-4 -ml-px h-full w-0.5 bg-line" />
              )}
              <div className="relative flex items-start space-x-3">
                <div className="relative">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-500/10 ring-1 ring-brand-500/20">
                    <ClockIcon className="h-4 w-4 text-brand-700" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-ink">{evento.evento}</p>
                    <p className="text-xs text-muted">{new Date(evento.data).toLocaleString()}</p>
                  </div>
                  <p className="text-sm text-muted">{evento.descricao}</p>
                  <p className="text-xs text-brand-700">por {evento.autor}</p>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

// ==================== PÁGINA PRINCIPAL ====================
export default function AdminChamadosPage() {
  const [statuses,setStatusUses] = useState<Type[]>([])
  const [prioridades,setPrioridades] = useState<Type[]>([])
  const [servicos,setServicos] = useState<Type[]>([])
  const [categorias,setCategorias] = useState<Type[]>([])
  

  useEffect(()=>{
     Defaults()
  },[])

  async function Defaults() {
    setStatusUses( await catalogoService.getDefaultChamadoEstado())
    setPrioridades( await catalogoService.getDefaultChamadoPrioridade())
    setServicos( await catalogoService.getDefaultTiposServico())
    setCategorias( await catalogoService.getDefaultCategoriaProblema())
  }

// ==================== DADOS MOCK ====================
  const GERAR_CHAMADOS_MOCK = (): Chamado[] => {

  const clientes = [
    { id: 'cli1', nome: 'Escritório Central' },
    { id: 'cli2', nome: 'Clínica Esperança' },
    { id: 'cli3', nome: 'Colégio Futuro' },
    { id: 'cli4', nome: 'Loja Tech Center' },
    { id: 'cli5', nome: 'Escola Primária' },
  ]
  const tecnicos = ['Carlos', 'Ana', 'Pedro', 'Equipa 1', 'Equipa 2', 'Equipa 3']
  
  const chamados: Chamado[] = []
  const hoje = new Date()
  
  for (let i = 0; i < 35; i++) {
    const data = new Date(hoje)
    data.setDate(data.getDate() - Math.floor(Math.random() * 30))
    
    const status = statuses[Math.floor(Math.random() * statuses.length)]
    const cliente = clientes[Math.floor(Math.random() * clientes.length)]
    const servico = servicos[Math.floor(Math.random() * servicos.length)]
    const prioridade = prioridades[Math.floor(Math.random() * prioridades.length)]
    const tecnico = tecnicos[Math.floor(Math.random() * tecnicos.length)]
    const categoria = categorias[Math.floor(Math.random() * categorias.length)]
    
    const concluido = status.nome === 'Concluído'
    
    chamados.push({
      id: `ch-${String(i + 1).padStart(4, '0')}`,
      codigo: `UONDO-CH-${String(i + 1).padStart(4, '0')}/2026`,
      cliente: cliente.nome,
      clienteId: cliente.id,
      servico,
      servicoId: `svc-${i + 1}`,
      categoria,
      categoriaId: `cat-${i + 1}`,
      status,
      statusId: `st-${i + 1}`,
      prioridade,
      prioridadeId: `pr-${i + 1}`,
      responsavel: tecnico,
      responsavelId: `tec-${i + 1}`,
      descricao: `Descrição do chamado ${i + 1}: ${categoria} - ${servico}`,
      dataCriacao: data.toISOString(),
      dataAtualizacao: new Date(data.getTime() + Math.random() * 86400000 * 2).toISOString(),
      dataConclusao: concluido ? new Date(data.getTime() + 86400000 * 3).toISOString() : undefined,
      valor: concluido ? Math.floor(Math.random() * 300000) + 50000 : 0,
      anexos: [],
      historico: [
        {
          id: `hist-${i}-1`,
          data: data.toISOString(),
          autor: 'Sistema',
          evento: 'Criação',
          descricao: `Chamado criado por ${cliente.nome}`
        }
      ],
      tempoAtendimento: concluido ? Math.floor(Math.random() * 48) + 1 : undefined,
      satisfacao: concluido ? Math.floor(Math.random() * 5) + 1 : undefined,
      tags: [categoria, prioridade]
    })
  }
  
  return chamados
}

const CHAMADOS_MOCK = GERAR_CHAMADOS_MOCK()

  const [chamados, setChamados] = useState<Chamado[]>(CHAMADOS_MOCK)
  const [filtros, setFiltros] = useState<FiltrosChamado>({
    status: [],
    prioridade: [],
    servico: [],
    categoria: [],
    responsavel: [],
    busca: ''
  })
  const [filtrosAbertos, setFiltrosAbertos] = useState(false)
  const [modalAberto, setModalAberto] = useState(false)
  const [chamadoSelecionado, setChamadoSelecionado] = useState<Chamado | undefined>()
  const [visualizandoChamado, setVisualizandoChamado] = useState<Chamado | null>(null)
  const [ordenacao, setOrdenacao] = useState<{ campo: keyof Chamado; direcao: 'asc' | 'desc' }>({
    campo: 'dataCriacao',
    direcao: 'desc'
  })



  // Filtragem e ordenação
  const chamadosFiltrados = useMemo(() => {
    let resultado = [...chamados]

    // Busca
    if (filtros.busca) {
      const busca = filtros.busca.toLowerCase()
      resultado = resultado.filter(c => 
        c.codigo.toLowerCase().includes(busca) ||
        c.cliente.toLowerCase().includes(busca) ||
        c.descricao.toLowerCase().includes(busca)
      )
    }

    // Filtros
    if (filtros.status.length > 0) {
      resultado = resultado.filter(c => filtros.status.includes(c.status))
    }
    if (filtros.prioridade.length > 0) {
      resultado = resultado.filter(c => filtros.prioridade.includes(c.prioridade))
    }
    if (filtros.servico.length > 0) {
      resultado = resultado.filter(c => filtros.servico.includes(c.servico))
    }
    if (filtros.categoria.length > 0) {
      resultado = resultado.filter(c => filtros.categoria.includes(c.categoria))
    }
    if (filtros.responsavel.length > 0) {
      resultado = resultado.filter(c => filtros.responsavel.includes(c.responsavel))
    }

    // Ordenação
    resultado.sort((a, b) => {
      const aVal = a[ordenacao.campo] || ''
      const bVal = b[ordenacao.campo] || ''
      if (aVal < bVal) return ordenacao.direcao === 'asc' ? -1 : 1
      if (aVal > bVal) return ordenacao.direcao === 'asc' ? 1 : -1
      return 0
    })

    return resultado
  }, [chamados, filtros, ordenacao])

  // Estatísticas dos chamados
  const stats = useMemo(() => {
    const total = chamados.length
    const ativos = chamados.filter(c => c.status !== 'Concluído').length
    const criticos = chamados.filter(c => c.prioridade === 'Crítica' && c.status !== 'Concluído').length
    const concluidosHoje = chamados.filter(c => 
      c.status === 'Concluído' && 
      c.dataConclusao && 
      new Date(c.dataConclusao).toDateString() === new Date().toDateString()
    ).length

    return { total, ativos, criticos, concluidosHoje }
  }, [chamados])

  const handleSaveChamado = (data: Partial<Chamado>) => {
    if (chamadoSelecionado) {
      // Editar
      setChamados(chamados.map(c => 
        c.id === chamadoSelecionado.id 
          ? { ...c, ...data, dataAtualizacao: new Date().toISOString() }
          : c
      ))
    } else {
      // Criar novo
      const novoChamado: Chamado = {
        id: `ch-${String(chamados.length + 1).padStart(4, '0')}`,
        codigo: `UONDO-CH-${String(chamados.length + 1).padStart(4, '0')}/2026`,
        cliente: data.cliente || '',
        clienteId: `cli-${Date.now()}`,
        servico: data.servico || '',
        servicoId: `svc-${Date.now()}`,
        categoria: data.categoria || '',
        categoriaId: `cat-${Date.now()}`,
        status: 'Recebido',
        statusId: `st-${Date.now()}`,
        prioridade: data.prioridade || 'Média',
        prioridadeId: `pr-${Date.now()}`,
        responsavel: data.responsavel || '',
        responsavelId: `tec-${Date.now()}`,
        descricao: data.descricao || '',
        dataCriacao: new Date().toISOString(),
        dataAtualizacao: new Date().toISOString(),
        valor: 0,
        anexos: [],
        historico: [
          {
            id: `hist-${Date.now()}`,
            data: new Date().toISOString(),
            autor: 'Sistema',
            evento: 'Criação',
            descricao: `Chamado criado por ${data.cliente || 'Cliente'}`
          }
        ],
        tags: [data.categoria || '', data.prioridade || '']
      }
      setChamados([novoChamado, ...chamados])
    }
    setModalAberto(false)
    setChamadoSelecionado(undefined)
  }

  const handleDeleteChamado = (id: string) => {
    if (confirm('Tem certeza que deseja excluir este chamado?')) {
      setChamados(chamados.filter(c => c.id !== id))
    }
  }

  const handleStatusChange = (id: string, novoStatus: string) => {
    setChamados(chamados.map(c => {
      if (c.id === id) {
        const historicoNovo: HistoricoEvento = {
          id: `hist-${Date.now()}`,
          data: new Date().toISOString(),
          autor: 'Sistema',
          evento: 'Mudança de Status',
          descricao: `Status alterado de "${c.status}" para "${novoStatus}"`,
          dadosAnteriores: { status: c.status },
          dadosNovos: { status: novoStatus }
        }
        return {
          ...c,
          status: novoStatus,
          dataAtualizacao: new Date().toISOString(),
          historico: [...c.historico, historicoNovo]
        }
      }
      return c
    }))
  }

  // Opções para filtros
  const opcoesStatus = Array.from(new Set(chamados.map(c => c.status)))
  const opcoesPrioridade = Array.from(new Set(chamados.map(c => c.prioridade)))
  const opcoesServico = Array.from(new Set(chamados.map(c => c.servico)))
  const opcoesCategoria = Array.from(new Set(chamados.map(c => c.categoria)))
  const opcoesResponsavel = Array.from(new Set(chamados.map(c => c.responsavel)))

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink">
            Chamados
          </h1>
          <p className="mt-1 text-muted">
            Gestão completa de tickets e suporte técnico
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              setChamadoSelecionado(undefined)
              setModalAberto(true)
            }}
            className="flex items-center gap-2 rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-white shadow-lift transition-all hover:bg-brand-700"
          >
            <PlusIcon className="h-5 w-5" />
            Novo Chamado
          </button>
        </div>
      </header>

      {/* Stats */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-line bg-white/75 p-4 shadow-soft">
          <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Total</p>
          <strong className="mt-1 block text-2xl text-ink">{stats.total}</strong>
        </div>
        <div className="rounded-lg border border-line bg-white/75 p-4 shadow-soft">
          <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Ativos</p>
          <strong className="mt-1 block text-2xl text-amber-600">{stats.ativos}</strong>
        </div>
        <div className="rounded-lg border border-line bg-white/75 p-4 shadow-soft">
          <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Críticos</p>
          <strong className="mt-1 block text-2xl text-red-600">{stats.criticos}</strong>
        </div>
        <div className="rounded-lg border border-line bg-white/75 p-4 shadow-soft">
          <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Concluídos Hoje</p>
          <strong className="mt-1 block text-2xl text-green-600">{stats.concluidosHoje}</strong>
        </div>
      </section>

      {/* Barra de Busca e Filtros */}
      <div className="rounded-lg border border-line bg-white/75 p-4 shadow-soft">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex-1 min-w-[200px]">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="text"
                placeholder="Buscar por código, cliente ou descrição..."
                className="w-full rounded-lg border border-line pl-9 pr-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                value={filtros.busca}
                onChange={(e) => setFiltros({ ...filtros, busca: e.target.value })}
              />
            </div>
          </div>
          <button
            onClick={() => setFiltrosAbertos(!filtrosAbertos)}
            className="flex items-center gap-2 rounded-lg border border-line px-4 py-2 text-sm font-semibold text-ink hover:bg-brand-50"
          >
            <FunnelIcon className="h-4 w-4" />
            Filtros
            <ChevronDownIcon className={`h-4 w-4 transition-transform ${filtrosAbertos ? 'rotate-180' : ''}`} />
          </button>
          <button
            onClick={() => setFiltros({
              status: [],
              prioridade: [],
              servico: [],
              categoria: [],
              responsavel: [],
              busca: ''
            })}
            className="rounded-lg px-4 py-2 text-sm text-muted hover:text-ink"
          >
            Limpar
          </button>
        </div>

        {/* Filtros Avançados */}
        {filtrosAbertos && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 grid gap-4 border-t border-line pt-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            <div>
              <label className="block text-xs font-bold uppercase tracking-[0.10em] text-muted">Status</label>
              <div className="mt-2 space-y-1">
                {opcoesStatus.map(status => (
                  <label key={status} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={filtros.status.includes(status)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFiltros({ ...filtros, status: [...filtros.status, status] })
                        } else {
                          setFiltros({ ...filtros, status: filtros.status.filter(s => s !== status) })
                        }
                      }}
                      className="rounded border-line text-brand-500 focus:ring-brand-500"
                    />
                    {status}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-[0.10em] text-muted">Prioridade</label>
              <div className="mt-2 space-y-1">
                {opcoesPrioridade.map(prioridade => (
                  <label key={prioridade} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={filtros.prioridade.includes(prioridade)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFiltros({ ...filtros, prioridade: [...filtros.prioridade, prioridade] })
                        } else {
                          setFiltros({ ...filtros, prioridade: filtros.prioridade.filter(p => p !== prioridade) })
                        }
                      }}
                      className="rounded border-line text-brand-500 focus:ring-brand-500"
                    />
                    {prioridade}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-[0.10em] text-muted">Serviço</label>
              <div className="mt-2 space-y-1">
                {opcoesServico.map(servico => (
                  <label key={servico} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={filtros.servico.includes(servico)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFiltros({ ...filtros, servico: [...filtros.servico, servico] })
                        } else {
                          setFiltros({ ...filtros, servico: filtros.servico.filter(s => s !== servico) })
                        }
                      }}
                      className="rounded border-line text-brand-500 focus:ring-brand-500"
                    />
                    {servico}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-[0.10em] text-muted">Técnico</label>
              <div className="mt-2 space-y-1">
                {opcoesResponsavel.map(responsavel => (
                  <label key={responsavel} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={filtros.responsavel.includes(responsavel)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFiltros({ ...filtros, responsavel: [...filtros.responsavel, responsavel] })
                        } else {
                          setFiltros({ ...filtros, responsavel: filtros.responsavel.filter(r => r !== responsavel) })
                        }
                      }}
                      className="rounded border-line text-brand-500 focus:ring-brand-500"
                    />
                    {responsavel}
                  </label>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Tabela de Chamados */}
      <div className="overflow-hidden rounded-lg border border-line bg-white/75 shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-brand-50/70">
                {[
                  { campo: 'codigo', label: 'Código' },
                  { campo: 'cliente', label: 'Cliente' },
                  { campo: 'servico', label: 'Serviço' },
                  { campo: 'status', label: 'Status' },
                  { campo: 'prioridade', label: 'Prioridade' },
                  { campo: 'responsavel', label: 'Técnico' },
                  { campo: 'dataCriacao', label: 'Data' },
                  { campo: 'valor', label: 'Valor' },
                  { campo: 'acoes', label: 'Ações' },
                ].map(({ campo, label }) => (
                  <th
                    key={campo}
                    onClick={() => {
                      if (campo !== 'acoes') {
                        setOrdenacao({
                          campo: campo as keyof Chamado,
                          direcao: ordenacao.campo === campo && ordenacao.direcao === 'asc' ? 'desc' : 'asc'
                        })
                      }
                    }}
                    className={`px-4 py-3 text-xs font-bold uppercase tracking-[0.05em] text-muted ${
                      campo !== 'acoes' ? 'cursor-pointer hover:text-ink' : ''
                    }`}
                  >
                    <div className="flex items-center gap-1">
                      {label}
                      {campo !== 'acoes' && ordenacao.campo === campo && (
                        ordenacao.direcao === 'asc' ? <ChevronUpIcon className="h-3 w-3" /> : <ChevronDownIcon className="h-3 w-3" />
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {chamadosFiltrados.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-4 py-8 text-center text-muted">
                    Nenhum chamado encontrado
                  </td>
                </tr>
              ) : (
                chamadosFiltrados.map((chamado, index) => (
                  <motion.tr
                    key={chamado.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.03 }}
                    whileHover={{ backgroundColor: 'rgba(111, 131, 115, 0.04)' }}
                    className="transition-colors"
                  >
                    <td className="px-4 py-3">
                      <p className="text-xs text-muted">{chamado.codigo}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-ink">{chamado.cliente}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm text-muted">{chamado.servico}</p>
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={chamado.status} />
                    </td>
                    <td className="px-4 py-3">
                      <PrioridadeBadge prioridade={chamado.prioridade} />
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm text-muted">{chamado.responsavel || 'Não atribuído'}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm text-muted">
                        {new Date(chamado.dataCriacao).toLocaleDateString('pt-PT')}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm font-semibold text-ink">
                        {chamado.valor > 0 ? `Kz ${chamado.valor.toLocaleString()}` : '-'}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => setVisualizandoChamado(chamado)}
                          className="rounded-full p-1.5 text-muted hover:bg-brand-50 hover:text-ink"
                          title="Visualizar"
                        >
                          <EyeIcon className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => {
                            setChamadoSelecionado(chamado)
                            setModalAberto(true)
                          }}
                          className="rounded-full p-1.5 text-muted hover:bg-brand-50 hover:text-ink"
                          title="Editar"
                        >
                          <PencilIcon className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteChamado(chamado.id)}
                          className="rounded-full p-1.5 text-muted hover:bg-red-50 hover:text-red-600"
                          title="Excluir"
                        >
                          <TrashIcon className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Rodapé da Tabela */}
        <div className="flex items-center justify-between border-t border-line px-4 py-3">
          <p className="text-sm text-muted">
            Mostrando {chamadosFiltrados.length} de {chamados.length} chamados
          </p>
          <div className="flex items-center gap-2">
            <button className="rounded-lg border border-line px-3 py-1 text-sm text-muted hover:bg-brand-50">
              Anterior
            </button>
            <span className="px-3 py-1 text-sm font-semibold text-ink">1</span>
            <button className="rounded-lg border border-line px-3 py-1 text-sm text-muted hover:bg-brand-50">
              Próximo
            </button>
          </div>
        </div>
      </div>

      {/* Modal de Visualização */}
      {visualizandoChamado && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-line pb-4">
              <div>
                <h2 className="font-display text-xl font-bold text-ink">
                  {visualizandoChamado.codigo}
                </h2>
                <p className="text-sm text-muted">{visualizandoChamado.cliente}</p>
              </div>
              <button
                onClick={() => setVisualizandoChamado(null)}
                className="rounded-full p-2 text-muted hover:bg-brand-50 hover:text-ink"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Status</p>
                <div className="mt-1">
                  <StatusBadge status={visualizandoChamado.status} />
                </div>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Prioridade</p>
                <div className="mt-1">
                  <PrioridadeBadge prioridade={visualizandoChamado.prioridade} />
                </div>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Serviço</p>
                <p className="mt-1 text-sm text-ink">{visualizandoChamado.servico}</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Categoria</p>
                <p className="mt-1 text-sm text-ink">{visualizandoChamado.categoria}</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Técnico</p>
                <p className="mt-1 text-sm text-ink">{visualizandoChamado.responsavel || 'Não atribuído'}</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Valor</p>
                <p className="mt-1 text-sm font-semibold text-ink">
                  {visualizandoChamado.valor > 0 ? `Kz ${visualizandoChamado.valor.toLocaleString()}` : 'Não orçamentado'}
                </p>
              </div>
            </div>

            <div className="mt-4">
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Descrição</p>
              <p className="mt-1 rounded-lg border border-line bg-brand-50/50 p-3 text-sm text-ink">
                {visualizandoChamado.descricao}
              </p>
            </div>

            <div className="mt-4">
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Histórico</p>
              <div className="mt-2">
                <HistoricoTimeline historico={visualizandoChamado.historico} />
              </div>
            </div>

            <div className="mt-4 flex items-center justify-end gap-3 border-t border-line pt-4">
              <button
                onClick={() => setVisualizandoChamado(null)}
                className="rounded-lg border border-line px-6 py-2 text-sm font-semibold text-ink hover:bg-brand-50"
              >
                Fechar
              </button>
              <button
                onClick={() => {
                  setChamadoSelecionado(visualizandoChamado)
                  setModalAberto(true)
                  setVisualizandoChamado(null)
                }}
                className="rounded-lg bg-brand-500 px-6 py-2 text-sm font-semibold text-white shadow-lift hover:bg-brand-700"
              >
                Editar
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Modal de Criação/Edição */}
      <ModalChamado
        isOpen={modalAberto}
        onClose={() => {
          setModalAberto(false)
          setChamadoSelecionado(undefined)
        }}
        chamado={chamadoSelecionado}
        onSave={handleSaveChamado}
      />
    </div>
  )
}