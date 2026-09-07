// AtendimentosPage.tsx - Tela completa de gestão de atendimentos
import { motion } from 'motion/react'
import { useState, useEffect, useMemo, useRef } from 'react'
import {
  PlusIcon, MagnifyingGlassIcon, FunnelIcon,
  XMarkIcon, ChevronDownIcon, ChevronUpIcon,
  ClockIcon, UserIcon, DocumentTextIcon,
  CheckCircleIcon, ExclamationTriangleIcon,
  PencilIcon, TrashIcon, EyeIcon,
  CalendarIcon, PaperClipIcon, PlayIcon,
  PauseIcon, StopIcon, ArrowPathIcon,
  WrenchScrewdriverIcon, ClipboardDocumentCheckIcon,
  ChatBubbleLeftRightIcon, PhotoIcon
} from '@heroicons/react/24/outline'

// ==================== TIPOS ====================
interface Atendimento {
  id: string
  chamadoId: string
  chamadoCodigo: string
  chamadoCliente: string
  tecnico: string
  tecnicoId: string
  dataInicio: string
  dataFim?: string
  tempoTotal?: number // em minutos
  diagnostico: string
  solucao: string
  observacoes: string
  materiaisUtilizados: string[]
  anexos: string[]
  status: 'em_andamento' | 'pausado' | 'concluido' | 'cancelado'
  prioridade: string
  tipoServico: string
  satisfacao?: number
  criadoPor: string
  criadoEm: string
  atualizadoEm: string
}

interface FiltrosAtendimento {
  tecnico: string[]
  status: string[]
  tipoServico: string[]
  prioridade: string[]
  dataInicio?: string
  dataFim?: string
  busca: string
}

// ==================== DADOS MOCK ====================
const GERAR_ATENDIMENTOS_MOCK = (): Atendimento[] => {
  const tecnicos = ['Carlos', 'Ana', 'Pedro', 'João', 'Maria']
  const statuses = ['em_andamento', 'pausado', 'concluido', 'cancelado']
  const prioridades = ['Crítica', 'Alta', 'Média', 'Baixa']
  const servicos = ['UONDO Network', 'UONDO Fix', 'UONDO Care', 'UONDO Cloud', 'UONDO Security']
  const materiais = ['Cabo de rede', 'Conector RJ45', 'Switch', 'Roteador', 'Fonte', 'HDMI', 'USB']
  const clientes = [
    'Escritório Central', 'Clínica Esperança', 'Colégio Futuro',
    'Loja Tech Center', 'Escola Primária', 'Clínica Saúde Total'
  ]

  const atendimentos: Atendimento[] = []
  const hoje = new Date()

  for (let i = 0; i < 30; i++) {
    const data = new Date(hoje)
    data.setDate(data.getDate() - Math.floor(Math.random() * 15))
    
    const status = statuses[Math.floor(Math.random() * statuses.length)]
    const tecnico = tecnicos[Math.floor(Math.random() * tecnicos.length)]
    const prioridade = prioridades[Math.floor(Math.random() * prioridades.length)]
    const servico = servicos[Math.floor(Math.random() * servicos.length)]
    const cliente = clientes[Math.floor(Math.random() * clientes.length)]
    
    const dataInicio = new Date(data)
    dataInicio.setHours(dataInicio.getHours() + Math.floor(Math.random() * 8) + 8)
    
    let dataFim: Date | undefined
    let tempoTotal: number | undefined
    
    if (status === 'concluido') {
      dataFim = new Date(dataInicio)
      const minutos = Math.floor(Math.random() * 240) + 30 // 30min a 4h
      dataFim.setMinutes(dataFim.getMinutes() + minutos)
      tempoTotal = Math.floor((dataFim.getTime() - dataInicio.getTime()) / (1000 * 60))
    } else if (status === 'em_andamento') {
      const minutos = Math.floor(Math.random() * 120) + 10
      tempoTotal = minutos
    } else if (status === 'pausado') {
      const minutos = Math.floor(Math.random() * 60) + 5
      tempoTotal = minutos
    }

    // Gerar materiais utilizados
    const numMateriais = Math.floor(Math.random() * 4) + 1
    const materiaisUsados = []
    for (let j = 0; j < numMateriais; j++) {
      const material = materiais[Math.floor(Math.random() * materiais.length)]
      if (!materiaisUsados.includes(material)) {
        materiaisUsados.push(material)
      }
    }

    atendimentos.push({
      id: `atend-${String(i + 1).padStart(4, '0')}`,
      chamadoId: `ch-${String(i + 1).padStart(4, '0')}`,
      chamadoCodigo: `UONDO-CH-${String(i + 1).padStart(4, '0')}/2026`,
      chamadoCliente: cliente,
      tecnico,
      tecnicoId: `tec-${String(i + 1).padStart(4, '0')}`,
      dataInicio: dataInicio.toISOString(),
      dataFim: dataFim?.toISOString(),
      tempoTotal,
      diagnostico: `Diagnóstico do atendimento ${i + 1}: ${servico} apresenta ${Math.random() > 0.5 ? 'instabilidade' : 'falha de conexão'}. ${Math.random() > 0.5 ? 'Necessita de substituição de componente.' : 'Configuração incorreta.'}`,
      solucao: status === 'concluido' ? `Solução aplicada: ${Math.random() > 0.5 ? 'Substituição de peça' : 'Reconfiguração de sistema'}. Testes realizados com sucesso.` : '',
      observacoes: `Observações técnicas: Cliente relatou ${Math.random() > 0.5 ? 'problemas recorrentes' : 'melhoria significativa após intervenção'}.`,
      materiaisUtilizados: materiaisUsados,
      anexos: Math.random() > 0.5 ? ['foto1.jpg', 'relatorio.pdf'] : [],
      status: status as any,
      prioridade,
      tipoServico: servico,
      satisfacao: status === 'concluido' ? Math.floor(Math.random() * 5) + 1 : undefined,
      criadoPor: 'Sistema',
      criadoEm: dataInicio.toISOString(),
      atualizadoEm: new Date(dataInicio.getTime() + 3600000).toISOString()
    })
  }

  return atendimentos
}

const ATENDIMENTOS_MOCK = GERAR_ATENDIMENTOS_MOCK()

// ==================== COMPONENTES ====================

// Badge de Status
const StatusAtendimentoBadge = ({ status }: { status: string }) => {
  const configs = {
    em_andamento: { label: 'Em Andamento', cor: 'bg-blue-500/15 text-blue-800 ring-blue-500/20', icone: <PlayIcon className="mr-1 h-3 w-3" /> },
    pausado: { label: 'Pausado', cor: 'bg-amber-500/15 text-amber-800 ring-amber-500/20', icone: <PauseIcon className="mr-1 h-3 w-3" /> },
    concluido: { label: 'Concluído', cor: 'bg-green-500/15 text-green-800 ring-green-500/20', icone: <CheckCircleIcon className="mr-1 h-3 w-3" /> },
    cancelado: { label: 'Cancelado', cor: 'bg-red-500/15 text-red-800 ring-red-500/20', icone: <XMarkIcon className="mr-1 h-3 w-3" /> }
  }

  const config = configs[status as keyof typeof configs] || configs.em_andamento

  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ${config.cor}`}>
      {config.icone}
      {config.label}
    </span>
  )
}

// Badge de Prioridade
const PrioridadeBadge = ({ prioridade }: { prioridade: string }) => {
  const configs = {
    'Crítica': 'bg-red-600 text-white',
    'Alta': 'bg-orange-500 text-white',
    'Média': 'bg-amber-500 text-white',
    'Baixa': 'bg-green-500 text-white'
  }

  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-bold ${configs[prioridade as keyof typeof configs] || configs['Média']}`}>
      {prioridade}
    </span>
  )
}

// Timer de Atendimento
const TimerAtendimento = ({ minutos }: { minutos: number }) => {
  const horas = Math.floor(minutos / 60)
  const minutosRestantes = minutos % 60

  return (
    <span className="font-mono text-sm">
      {horas > 0 ? `${horas}h ` : ''}{minutosRestantes}min
    </span>
  )
}

// Modal de Criação/Edição de Atendimento
const ModalAtendimento = ({
  isOpen,
  onClose,
  atendimento,
  onSave,
  chamadosDisponiveis
}: {
  isOpen: boolean
  onClose: () => void
  atendimento?: Atendimento
  onSave: (data: Partial<Atendimento>) => void
  chamadosDisponiveis: { id: string; codigo: string; cliente: string; servico: string }[]
}) => {
  const [formData, setFormData] = useState<Partial<Atendimento>>({
    chamadoId: '',
    tecnico: '',
    diagnostico: '',
    solucao: '',
    observacoes: '',
    materiaisUtilizados: [],
    status: 'em_andamento'
  })

  const [novoMaterial, setNovoMaterial] = useState('')

  useEffect(() => {
    if (atendimento) {
      setFormData(atendimento)
    } else {
      setFormData({
        chamadoId: '',
        tecnico: '',
        diagnostico: '',
        solucao: '',
        observacoes: '',
        materiaisUtilizados: [],
        status: 'em_andamento'
      })
    }
  }, [atendimento])

  if (!isOpen) return null

  const handleAddMaterial = () => {
    if (novoMaterial.trim()) {
      setFormData({
        ...formData,
        materiaisUtilizados: [...(formData.materiaisUtilizados || []), novoMaterial.trim()]
      })
      setNovoMaterial('')
    }
  }

  const handleRemoveMaterial = (index: number) => {
    setFormData({
      ...formData,
      materiaisUtilizados: (formData.materiaisUtilizados || []).filter((_, i) => i !== index)
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl bg-white p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-line pb-4">
          <h2 className="font-display text-xl font-bold text-ink">
            {atendimento ? 'Editar Atendimento' : 'Novo Atendimento'}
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
              <label className="block text-sm font-semibold text-ink">Chamado *</label>
              <select
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                value={formData.chamadoId}
                onChange={(e) => setFormData({ ...formData, chamadoId: e.target.value })}
                required
                disabled={!!atendimento}
              >
                <option value="">Selecione um chamado...</option>
                {chamadosDisponiveis.map(ch => (
                  <option key={ch.id} value={ch.id}>
                    {ch.codigo} - {ch.cliente} ({ch.servico})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-ink">Técnico *</label>
              <select
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                value={formData.tecnico}
                onChange={(e) => setFormData({ ...formData, tecnico: e.target.value })}
                required
              >
                <option value="">Selecione...</option>
                <option value="Carlos">Carlos</option>
                <option value="Ana">Ana</option>
                <option value="Pedro">Pedro</option>
                <option value="João">João</option>
                <option value="Maria">Maria</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-ink">Status</label>
              <select
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
              >
                <option value="em_andamento">Em Andamento</option>
                <option value="pausado">Pausado</option>
                <option value="concluido">Concluído</option>
                <option value="cancelado">Cancelado</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-ink">Data Início</label>
              <input
                type="datetime-local"
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                value={formData.dataInicio?.slice(0, 16) || ''}
                onChange={(e) => setFormData({ ...formData, dataInicio: e.target.value })}
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-ink">Diagnóstico *</label>
              <textarea
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                rows={3}
                value={formData.diagnostico}
                onChange={(e) => setFormData({ ...formData, diagnostico: e.target.value })}
                required
                placeholder="Descreva o diagnóstico técnico..."
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-ink">Solução Aplicada</label>
              <textarea
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                rows={3}
                value={formData.solucao}
                onChange={(e) => setFormData({ ...formData, solucao: e.target.value })}
                placeholder="Descreva a solução aplicada..."
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-ink">Observações</label>
              <textarea
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                rows={2}
                value={formData.observacoes}
                onChange={(e) => setFormData({ ...formData, observacoes: e.target.value })}
                placeholder="Observações adicionais..."
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-ink">Materiais Utilizados</label>
              <div className="mt-1 flex gap-2">
                <input
                  type="text"
                  className="flex-1 rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                  placeholder="Adicionar material..."
                  value={novoMaterial}
                  onChange={(e) => setNovoMaterial(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      handleAddMaterial()
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={handleAddMaterial}
                  className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
                >
                  Adicionar
                </button>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {(formData.materiaisUtilizados || []).map((material, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-1 rounded-full bg-brand-100 px-3 py-1 text-sm text-brand-700"
                  >
                    {material}
                    <button
                      type="button"
                      onClick={() => handleRemoveMaterial(index)}
                      className="text-brand-500 hover:text-brand-700"
                    >
                      <XMarkIcon className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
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
              {atendimento ? 'Salvar Alterações' : 'Iniciar Atendimento'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}

// Modal de Detalhes do Atendimento
const DetalhesAtendimentoModal = ({
  atendimento,
  onClose,
  onEdit,
  onDelete
}: {
  atendimento: Atendimento | null
  onClose: () => void
  onEdit: (atendimento: Atendimento) => void
  onDelete: (id: string) => void
}) => {
  if (!atendimento) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl bg-white p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between border-b border-line pb-4">
          <div>
            <h2 className="font-display text-xl font-bold text-ink">
              Atendimento #{atendimento.id}
            </h2>
            <p className="text-sm text-muted">{atendimento.chamadoCodigo} - {atendimento.chamadoCliente}</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-muted hover:bg-brand-50 hover:text-ink"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        <div className="mt-4 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Status</p>
              <div className="mt-1">
                <StatusAtendimentoBadge status={atendimento.status} />
              </div>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Prioridade</p>
              <div className="mt-1">
                <PrioridadeBadge prioridade={atendimento.prioridade} />
              </div>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Técnico</p>
              <p className="mt-1 text-sm text-ink">{atendimento.tecnico}</p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Tempo</p>
              <p className="mt-1 text-sm text-ink">
                {atendimento.tempoTotal ? <TimerAtendimento minutos={atendimento.tempoTotal} /> : 'N/A'}
              </p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Data Início</p>
              <p className="mt-1 text-sm text-ink">
                {new Date(atendimento.dataInicio).toLocaleString('pt-PT')}
              </p>
            </div>
            {atendimento.dataFim && (
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Data Fim</p>
                <p className="mt-1 text-sm text-ink">
                  {new Date(atendimento.dataFim).toLocaleString('pt-PT')}
                </p>
              </div>
            )}
            {atendimento.satisfacao && (
              <div className="sm:col-span-2">
                <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Satisfação</p>
                <div className="mt-1 flex items-center gap-1">
                  {Array.from({ length: 5 }, (_, i) => (
                    <span key={i} className="text-xl">
                      {i < atendimento.satisfacao! ? '⭐' : '☆'}
                    </span>
                  ))}
                  <span className="ml-2 text-sm text-muted">({atendimento.satisfacao}/5)</span>
                </div>
              </div>
            )}
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Diagnóstico</p>
            <p className="mt-1 rounded-lg border border-line bg-brand-50/50 p-3 text-sm text-ink">
              {atendimento.diagnostico}
            </p>
          </div>

          {atendimento.solucao && (
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Solução Aplicada</p>
              <p className="mt-1 rounded-lg border border-line bg-brand-50/50 p-3 text-sm text-ink">
                {atendimento.solucao}
              </p>
            </div>
          )}

          {atendimento.observacoes && (
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Observações</p>
              <p className="mt-1 text-sm text-ink">{atendimento.observacoes}</p>
            </div>
          )}

          {atendimento.materiaisUtilizados.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Materiais Utilizados</p>
              <div className="mt-1 flex flex-wrap gap-2">
                {atendimento.materiaisUtilizados.map((material, index) => (
                  <span key={index} className="rounded-full bg-brand-100 px-3 py-1 text-sm text-brand-700">
                    {material}
                  </span>
                ))}
              </div>
            </div>
          )}

          {atendimento.anexos.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Anexos</p>
              <div className="mt-1 flex flex-wrap gap-2">
                {atendimento.anexos.map((anexo, index) => (
                  <span key={index} className="inline-flex items-center gap-1 rounded-lg border border-line px-3 py-1 text-sm">
                    <PaperClipIcon className="h-4 w-4 text-muted" />
                    {anexo}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="mt-6 flex items-center justify-end gap-3 border-t border-line pt-4">
          <button
            onClick={() => {
              if (confirm('Tem certeza que deseja excluir este atendimento?')) {
                onDelete(atendimento.id)
                onClose()
              }
            }}
            className="text-sm text-red-600 hover:text-red-800"
          >
            Excluir
          </button>
          <button
            onClick={() => {
              onEdit(atendimento)
              onClose()
            }}
            className="rounded-lg border border-line px-6 py-2 text-sm font-semibold text-ink hover:bg-brand-50"
          >
            Editar
          </button>
          <button
            onClick={onClose}
            className="rounded-lg bg-brand-500 px-6 py-2 text-sm font-semibold text-white shadow-lift hover:bg-brand-700"
          >
            Fechar
          </button>
        </div>
      </motion.div>
    </div>
  )
}

// ==================== PÁGINA PRINCIPAL ====================
export default function AtendimentosPage() {
  const [atendimentos, setAtendimentos] = useState<Atendimento[]>(ATENDIMENTOS_MOCK)
  const [filtros, setFiltros] = useState<FiltrosAtendimento>({
    tecnico: [],
    status: [],
    tipoServico: [],
    prioridade: [],
    busca: ''
  })
  const [filtrosAbertos, setFiltrosAbertos] = useState(false)
  const [modalAberto, setModalAberto] = useState(false)
  const [atendimentoSelecionado, setAtendimentoSelecionado] = useState<Atendimento | undefined>()
  const [detalhesAtendimento, setDetalhesAtendimento] = useState<Atendimento | null>(null)
  const [ordenacao, setOrdenacao] = useState<{ campo: keyof Atendimento; direcao: 'asc' | 'desc' }>({
    campo: 'dataInicio',
    direcao: 'desc'
  })

  // Chamados disponíveis para associar
  const chamadosDisponiveis = useMemo(() => {
    const chamadosUsados = new Set(atendimentos.map(a => a.chamadoId))
    return [
      { id: 'ch-0001', codigo: 'UONDO-CH-0001/2026', cliente: 'Escritório Central', servico: 'UONDO Network' },
      { id: 'ch-0002', codigo: 'UONDO-CH-0002/2026', cliente: 'Clínica Esperança', servico: 'UONDO Fix' },
      { id: 'ch-0003', codigo: 'UONDO-CH-0003/2026', cliente: 'Colégio Futuro', servico: 'UONDO Care' },
    ].filter(ch => !chamadosUsados.has(ch.id))
  }, [atendimentos])

  // Filtragem e ordenação
  const atendimentosFiltrados = useMemo(() => {
    let resultado = [...atendimentos]

    // Busca
    if (filtros.busca) {
      const busca = filtros.busca.toLowerCase()
      resultado = resultado.filter(a =>
        a.chamadoCodigo.toLowerCase().includes(busca) ||
        a.chamadoCliente.toLowerCase().includes(busca) ||
        a.diagnostico.toLowerCase().includes(busca) ||
        a.tecnico.toLowerCase().includes(busca)
      )
    }

    // Filtros
    if (filtros.tecnico.length > 0) {
      resultado = resultado.filter(a => filtros.tecnico.includes(a.tecnico))
    }
    if (filtros.status.length > 0) {
      resultado = resultado.filter(a => filtros.status.includes(a.status))
    }
    if (filtros.tipoServico.length > 0) {
      resultado = resultado.filter(a => filtros.tipoServico.includes(a.tipoServico))
    }
    if (filtros.prioridade.length > 0) {
      resultado = resultado.filter(a => filtros.prioridade.includes(a.prioridade))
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
  }, [atendimentos, filtros, ordenacao])

  // Estatísticas
  const stats = useMemo(() => {
    const total = atendimentos.length
    const emAndamento = atendimentos.filter(a => a.status === 'em_andamento').length
    const pausados = atendimentos.filter(a => a.status === 'pausado').length
    const concluidos = atendimentos.filter(a => a.status === 'concluido').length
    const tempoMedio = atendimentos
      .filter(a => a.tempoTotal)
      .reduce((acc, a) => acc + (a.tempoTotal || 0), 0) / (atendimentos.filter(a => a.tempoTotal).length || 1)

    return { total, emAndamento, pausados, concluidos, tempoMedio }
  }, [atendimentos])

  // Handlers
  const handleSaveAtendimento = (data: Partial<Atendimento>) => {
    if (atendimentoSelecionado) {
      // Editar
      setAtendimentos(atendimentos.map(a =>
        a.id === atendimentoSelecionado.id
          ? { ...a, ...data, atualizadoEm: new Date().toISOString() }
          : a
      ))
    } else {
      // Criar novo
      const chamado = chamadosDisponiveis.find(c => c.id === data.chamadoId)
      const novoAtendimento: Atendimento = {
        id: `atend-${String(atendimentos.length + 1).padStart(4, '0')}`,
        chamadoId: data.chamadoId || '',
        chamadoCodigo: chamado?.codigo || '',
        chamadoCliente: chamado?.cliente || '',
        tecnico: data.tecnico || '',
        tecnicoId: `tec-${Date.now()}`,
        dataInicio: data.dataInicio || new Date().toISOString(),
        diagnostico: data.diagnostico || '',
        solucao: data.solucao || '',
        observacoes: data.observacoes || '',
        materiaisUtilizados: data.materiaisUtilizados || [],
        anexos: [],
        status: data.status as any || 'em_andamento',
        prioridade: 'Média',
        tipoServico: chamado?.servico || '',
        criadoPor: 'Sistema',
        criadoEm: new Date().toISOString(),
        atualizadoEm: new Date().toISOString()
      }
      setAtendimentos([novoAtendimento, ...atendimentos])
    }
    setModalAberto(false)
    setAtendimentoSelecionado(undefined)
  }

  const handleDeleteAtendimento = (id: string) => {
    setAtendimentos(atendimentos.filter(a => a.id !== id))
  }

  const handleEditAtendimento = (atendimento: Atendimento) => {
    setAtendimentoSelecionado(atendimento)
    setModalAberto(true)
  }

  // Opções para filtros
  const opcoesTecnicos = Array.from(new Set(atendimentos.map(a => a.tecnico)))
  const opcoesStatus = Array.from(new Set(atendimentos.map(a => a.status)))
  const opcoesServicos = Array.from(new Set(atendimentos.map(a => a.tipoServico)))
  const opcoesPrioridades = Array.from(new Set(atendimentos.map(a => a.prioridade)))

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink">
            Atendimentos Técnicos
          </h1>
          <p className="mt-1 text-muted">
            Registro detalhado de todo trabalho técnico realizado
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              setAtendimentoSelecionado(undefined)
              setModalAberto(true)
            }}
            className="flex items-center gap-2 rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-white shadow-lift transition-all hover:bg-brand-700"
          >
            <PlusIcon className="h-5 w-5" />
            Novo Atendimento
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
          <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Em Andamento</p>
          <strong className="mt-1 block text-2xl text-blue-600">{stats.emAndamento}</strong>
        </div>
        <div className="rounded-lg border border-line bg-white/75 p-4 shadow-soft">
          <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Concluídos</p>
          <strong className="mt-1 block text-2xl text-green-600">{stats.concluidos}</strong>
        </div>
        <div className="rounded-lg border border-line bg-white/75 p-4 shadow-soft">
          <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Tempo Médio</p>
          <strong className="mt-1 block text-2xl text-ink">
            {stats.tempoMedio > 0 ? <TimerAtendimento minutos={Math.round(stats.tempoMedio)} /> : 'N/A'}
          </strong>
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
                placeholder="Buscar por código, cliente, diagnóstico..."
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
              tecnico: [],
              status: [],
              tipoServico: [],
              prioridade: [],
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
              <label className="block text-xs font-bold uppercase tracking-[0.10em] text-muted">Técnico</label>
              <div className="mt-2 space-y-1">
                {opcoesTecnicos.map(tecnico => (
                  <label key={tecnico} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={filtros.tecnico.includes(tecnico)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFiltros({ ...filtros, tecnico: [...filtros.tecnico, tecnico] })
                        } else {
                          setFiltros({ ...filtros, tecnico: filtros.tecnico.filter(t => t !== tecnico) })
                        }
                      }}
                      className="rounded border-line text-brand-500 focus:ring-brand-500"
                    />
                    {tecnico}
                  </label>
                ))}
              </div>
            </div>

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
                    {status === 'em_andamento' ? 'Em Andamento' :
                     status === 'pausado' ? 'Pausado' :
                     status === 'concluido' ? 'Concluído' : 'Cancelado'}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-[0.10em] text-muted">Serviço</label>
              <div className="mt-2 space-y-1">
                {opcoesServicos.map(servico => (
                  <label key={servico} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={filtros.tipoServico.includes(servico)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFiltros({ ...filtros, tipoServico: [...filtros.tipoServico, servico] })
                        } else {
                          setFiltros({ ...filtros, tipoServico: filtros.tipoServico.filter(s => s !== servico) })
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
              <label className="block text-xs font-bold uppercase tracking-[0.10em] text-muted">Prioridade</label>
              <div className="mt-2 space-y-1">
                {opcoesPrioridades.map(prioridade => (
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
          </motion.div>
        )}
      </div>

      {/* Tabela de Atendimentos */}
      <div className="overflow-hidden rounded-lg border border-line bg-white/75 shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-brand-50/70">
                {[
                  { campo: 'chamadoCodigo', label: 'Chamado' },
                  { campo: 'chamadoCliente', label: 'Cliente' },
                  { campo: 'tecnico', label: 'Técnico' },
                  { campo: 'tipoServico', label: 'Serviço' },
                  { campo: 'status', label: 'Status' },
                  { campo: 'prioridade', label: 'Prioridade' },
                  { campo: 'tempoTotal', label: 'Tempo' },
                  { campo: 'dataInicio', label: 'Data Início' },
                  { campo: 'acoes', label: 'Ações' },
                ].map(({ campo, label }) => (
                  <th
                    key={campo}
                    onClick={() => {
                      if (campo !== 'acoes') {
                        setOrdenacao({
                          campo: campo as keyof Atendimento,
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
              {atendimentosFiltrados.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-4 py-8 text-center text-muted">
                    Nenhum atendimento encontrado
                  </td>
                </tr>
              ) : (
                atendimentosFiltrados.map((atendimento, index) => (
                  <motion.tr
                    key={atendimento.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.03 }}
                    whileHover={{ backgroundColor: 'rgba(111, 131, 115, 0.04)' }}
                    className="transition-colors cursor-pointer"
                    onClick={() => setDetalhesAtendimento(atendimento)}
                  >
                    <td className="px-4 py-3">
                      <p className="text-xs font-medium text-ink">{atendimento.chamadoCodigo}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm text-ink">{atendimento.chamadoCliente}</p>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <UserIcon className="h-4 w-4 text-muted" />
                        <span className="text-sm text-ink">{atendimento.tecnico}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm text-muted">{atendimento.tipoServico}</p>
                    </td>
                    <td className="px-4 py-3">
                      <StatusAtendimentoBadge status={atendimento.status} />
                    </td>
                    <td className="px-4 py-3">
                      <PrioridadeBadge prioridade={atendimento.prioridade} />
                    </td>
                    <td className="px-4 py-3">
                      {atendimento.tempoTotal ? (
                        <TimerAtendimento minutos={atendimento.tempoTotal} />
                      ) : (
                        <span className="text-sm text-muted">-</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm text-muted">
                        {new Date(atendimento.dataInicio).toLocaleDateString('pt-PT')}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            setDetalhesAtendimento(atendimento)
                          }}
                          className="rounded-full p-1.5 text-muted hover:bg-brand-50 hover:text-ink"
                          title="Visualizar"
                        >
                          <EyeIcon className="h-4 w-4" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            handleEditAtendimento(atendimento)
                          }}
                          className="rounded-full p-1.5 text-muted hover:bg-brand-50 hover:text-ink"
                          title="Editar"
                        >
                          <PencilIcon className="h-4 w-4" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            if (confirm('Tem certeza que deseja excluir este atendimento?')) {
                              handleDeleteAtendimento(atendimento.id)
                            }
                          }}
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
            Mostrando {atendimentosFiltrados.length} de {atendimentos.length} atendimentos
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

      {/* Modal de Criação/Edição */}
      <ModalAtendimento
        isOpen={modalAberto}
        onClose={() => {
          setModalAberto(false)
          setAtendimentoSelecionado(undefined)
        }}
        atendimento={atendimentoSelecionado}
        onSave={handleSaveAtendimento}
        chamadosDisponiveis={chamadosDisponiveis}
      />

      {/* Modal de Detalhes */}
      <DetalhesAtendimentoModal
        atendimento={detalhesAtendimento}
        onClose={() => setDetalhesAtendimento(null)}
        onEdit={handleEditAtendimento}
        onDelete={handleDeleteAtendimento}
      />
    </div>
  )
}