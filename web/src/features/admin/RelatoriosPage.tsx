// RelatoriosPage.tsx - Tela completa de gestão de relatórios
import { motion } from 'motion/react'
import { useState, useEffect, useMemo } from 'react'
import {
  PlusIcon, MagnifyingGlassIcon, FunnelIcon,
  XMarkIcon, ChevronDownIcon, ChevronUpIcon,
  DocumentTextIcon, DocumentChartBarIcon,
  CheckCircleIcon, ExclamationTriangleIcon,
  PencilIcon, TrashIcon, EyeIcon,
  CalendarIcon, PaperClipIcon, UserIcon,
  BuildingOfficeIcon, ClockIcon, PrinterIcon,
  EnvelopeIcon, ArrowDownTrayIcon,
  ChartBarIcon, ChartPieIcon,
  PresentationChartLineIcon, ClipboardDocumentCheckIcon,
  StarIcon, FlagIcon, TrophyIcon
} from '@heroicons/react/24/outline'

// ==================== TIPOS ====================
interface Relatorio {
  id: string
  codigo: string
  ordemServicoId: string
  ordemServicoCodigo: string
  chamadoId: string
  chamadoCodigo: string
  cliente: string
  clienteId: string
  tecnico: string
  tecnicoId: string
  servico: string
  status: 'rascunho' | 'finalizado' | 'entregue' | 'arquivado'
  dataCriacao: string
  dataFinalizacao?: string
  dataEntrega?: string
  problemaIdentificado: string
  intervencaoRealizada: string
  recomendacoes: string
  estadoFinal: 'resolvido' | 'parcial' | 'nao_resolvido'
  materiaisUtilizados: string[]
  tempoGasto: number // em horas
  satisfacaoCliente: number // 1-5
  feedbackCliente?: string
  anexos: string[]
  observacoes: string
  assinaturaTecnico: boolean
  assinaturaCliente: boolean
  historico: HistoricoRelatorio[]
  metricas: MetricasRelatorio
  tags: string[]
}

interface HistoricoRelatorio {
  id: string
  data: string
  acao: string
  usuario: string
  descricao: string
}

interface MetricasRelatorio {
  tempoEfetivo: number
  custoTotal: number
  economias: number
  eficiencia: number
}

interface FiltrosRelatorio {
  status: string[]
  tecnico: string[]
  cliente: string[]
  servico: string[]
  estadoFinal: string[]
  dataInicio?: string
  dataFim?: string
  satisfacaoMin?: number
  busca: string
}

// ==================== DADOS MOCK ====================
const GERAR_RELATORIOS_MOCK = (): Relatorio[] => {
  const clientes = [
    { id: 'cli1', nome: 'Escritório Central' },
    { id: 'cli2', nome: 'Clínica Esperança' },
    { id: 'cli3', nome: 'Colégio Futuro' },
    { id: 'cli4', nome: 'Loja Tech Center' },
    { id: 'cli5', nome: 'Escola Primária' },
  ]
  const tecnicos = ['Carlos', 'Ana', 'Pedro', 'João', 'Maria']
  const servicos = ['UONDO Network', 'UONDO Fix', 'UONDO Care', 'UONDO Cloud', 'UONDO Security']
  const statuses = ['rascunho', 'finalizado', 'entregue', 'arquivado']
  const estadosFinais = ['resolvido', 'parcial', 'nao_resolvido']
  const tags = ['Urgente', 'Preventivo', 'Corretivo', 'Melhoria', 'Emergência']
  const materiais = ['Cabo de rede', 'Conector RJ45', 'Switch', 'Roteador', 'Fonte', 'HDMI', 'USB']

  const relatorios: Relatorio[] = []
  const hoje = new Date()

  for (let i = 0; i < 25; i++) {
    const data = new Date(hoje)
    data.setDate(data.getDate() - Math.floor(Math.random() * 30))
    
    const cliente = clientes[Math.floor(Math.random() * clientes.length)]
    const tecnico = tecnicos[Math.floor(Math.random() * tecnicos.length)]
    const servico = servicos[Math.floor(Math.random() * servicos.length)]
    const status = statuses[Math.floor(Math.random() * statuses.length)]
    const estadoFinal = estadosFinais[Math.floor(Math.random() * estadosFinais.length)]
    const satisfacao = Math.floor(Math.random() * 5) + 1

    // Gerar materiais utilizados
    const numMateriais = Math.floor(Math.random() * 4) + 1
    const materiaisUsados = []
    for (let j = 0; j < numMateriais; j++) {
      const material = materiais[Math.floor(Math.random() * materiais.length)]
      if (!materiaisUsados.includes(material)) {
        materiaisUsados.push(material)
      }
    }

    // Histórico
    const historico: HistoricoRelatorio[] = [
      {
        id: `hist-${i}-1`,
        data: data.toISOString(),
        acao: 'Criação',
        usuario: tecnico,
        descricao: 'Relatório criado'
      }
    ]

    if (status === 'finalizado' || status === 'entregue' || status === 'arquivado') {
      const dataFinalizacao = new Date(data)
      dataFinalizacao.setDate(dataFinalizacao.getDate() + 2)
      historico.push({
        id: `hist-${i}-2`,
        data: dataFinalizacao.toISOString(),
        acao: 'Finalização',
        usuario: tecnico,
        descricao: 'Relatório finalizado'
      })
    }

    if (status === 'entregue' || status === 'arquivado') {
      const dataEntrega = new Date(data)
      dataEntrega.setDate(dataEntrega.getDate() + 3)
      historico.push({
        id: `hist-${i}-3`,
        data: dataEntrega.toISOString(),
        acao: 'Entrega',
        usuario: cliente.nome,
        descricao: 'Relatório entregue ao cliente'
      })
    }

    relatorios.push({
      id: `rel-${String(i + 1).padStart(4, '0')}`,
      codigo: `UONDO-RPT-${String(i + 1).padStart(4, '0')}/2026`,
      ordemServicoId: `os-${String(i + 1).padStart(4, '0')}`,
      ordemServicoCodigo: `UONDO-OS-${String(i + 1).padStart(4, '0')}/2026`,
      chamadoId: `ch-${String(i + 1).padStart(4, '0')}`,
      chamadoCodigo: `UONDO-CH-${String(i + 1).padStart(4, '0')}/2026`,
      cliente: cliente.nome,
      clienteId: cliente.id,
      tecnico,
      tecnicoId: `tec-${i + 1}`,
      servico,
      status: status as any,
      dataCriacao: data.toISOString(),
      dataFinalizacao: status !== 'rascunho' ? new Date(data.getTime() + 86400000 * 2).toISOString() : undefined,
      dataEntrega: status === 'entregue' || status === 'arquivado' ? new Date(data.getTime() + 86400000 * 3).toISOString() : undefined,
      problemaIdentificado: `Problema identificado no serviço de ${servico}: ${Math.random() > 0.5 ? 'Falha de hardware' : 'Configuração incorreta'} causando ${Math.random() > 0.5 ? 'instabilidade' : 'indisponibilidade'}.`,
      intervencaoRealizada: `Intervenção realizada: ${Math.random() > 0.5 ? 'Substituição de componentes' : 'Reconfiguração de sistema'}. Testes realizados e validados.`,
      recomendacoes: `Recomendações: ${Math.random() > 0.5 ? 'Monitorar sistema nos próximos 30 dias' : 'Realizar backup semanal'}. ${Math.random() > 0.5 ? 'Considerar upgrade de hardware' : 'Manter rotina de manutenção'}.`,
      estadoFinal: estadoFinal as any,
      materiaisUtilizados: materiaisUsados,
      tempoGasto: Math.floor(Math.random() * 8) + 2,
      satisfacaoCliente: satisfacao,
      feedbackCliente: Math.random() > 0.5 ? `Cliente satisfeito com o serviço. Destacou ${Math.random() > 0.5 ? 'rapidez' : 'qualidade'} do atendimento.` : undefined,
      anexos: Math.random() > 0.6 ? ['relatorio_final.pdf', 'fotos_servico.jpg'] : [],
      observacoes: `Observações: ${Math.random() > 0.5 ? 'Atendimento realizado dentro do prazo' : 'Cliente colaborou com informações'}.`,
      assinaturaTecnico: status !== 'rascunho',
      assinaturaCliente: status === 'entregue' || status === 'arquivado',
      historico,
      metricas: {
        tempoEfetivo: Math.floor(Math.random() * 8) + 2,
        custoTotal: Math.floor(Math.random() * 200000) + 50000,
        economias: Math.floor(Math.random() * 50000),
        eficiencia: Math.floor(Math.random() * 30) + 70
      },
      tags: [
        tags[Math.floor(Math.random() * tags.length)],
        tags[Math.floor(Math.random() * tags.length)]
      ].filter((v, i, a) => a.indexOf(v) === i).slice(0, 2)
    })
  }

  return relatorios
}

const RELATORIOS_MOCK = GERAR_RELATORIOS_MOCK()

// ==================== COMPONENTES ====================

// Badge de Status
const StatusRelatorioBadge = ({ status }: { status: string }) => {
  const configs = {
    rascunho: { label: 'Rascunho', cor: 'bg-gray-500/15 text-gray-800 ring-gray-500/20', icone: <DocumentTextIcon className="mr-1 h-3 w-3" /> },
    finalizado: { label: 'Finalizado', cor: 'bg-blue-500/15 text-blue-800 ring-blue-500/20', icone: <CheckCircleIcon className="mr-1 h-3 w-3" /> },
    entregue: { label: 'Entregue', cor: 'bg-green-500/15 text-green-800 ring-green-500/20', icone: <CheckCircleIcon className="mr-1 h-3 w-3" /> },
    arquivado: { label: 'Arquivado', cor: 'bg-purple-500/15 text-purple-800 ring-purple-500/20', icone: <DocumentTextIcon className="mr-1 h-3 w-3" /> }
  }

  const config = configs[status as keyof typeof configs] || configs.rascunho

  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ${config.cor}`}>
      {config.icone}
      {config.label}
    </span>
  )
}

// Badge de Estado Final
const EstadoFinalBadge = ({ estado }: { estado: string }) => {
  const configs = {
    resolvido: { label: '✅ Resolvido', cor: 'bg-green-100 text-green-800' },
    parcial: { label: '⚠️ Parcial', cor: 'bg-amber-100 text-amber-800' },
    nao_resolvido: { label: '❌ Não Resolvido', cor: 'bg-red-100 text-red-800' }
  }

  const config = configs[estado as keyof typeof configs] || configs.parcial

  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${config.cor}`}>
      {config.label}
    </span>
  )
}

// Estrelas de Satisfação
const EstrelasSatisfacao = ({ nota, size = 'sm' }: { nota: number; size?: 'sm' | 'md' | 'lg' }) => {
  const sizes = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-6 w-6'
  }

  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <StarIcon
          key={i}
          className={`${sizes[size]} ${i < nota ? 'text-amber-400 fill-amber-400' : 'text-gray-300'}`}
        />
      ))}
    </div>
  )
}

// Modal de Criação/Edição
const ModalRelatorio = ({
  isOpen,
  onClose,
  relatorio,
  onSave,
  ordensDisponiveis
}: {
  isOpen: boolean
  onClose: () => void
  relatorio?: Relatorio
  onSave: (data: Partial<Relatorio>) => void
  ordensDisponiveis: { id: string; codigo: string; cliente: string; servico: string }[]
}) => {
  const [formData, setFormData] = useState<Partial<Relatorio>>({
    ordemServicoId: '',
    cliente: '',
    tecnico: '',
    servico: '',
    problemaIdentificado: '',
    intervencaoRealizada: '',
    recomendacoes: '',
    estadoFinal: 'resolvido',
    satisfacaoCliente: 4,
    tempoGasto: 2,
    observacoes: '',
    materiaisUtilizados: []
  })

  const [novoMaterial, setNovoMaterial] = useState('')

  useEffect(() => {
    if (relatorio) {
      setFormData(relatorio)
    } else {
      setFormData({
        ordemServicoId: '',
        cliente: '',
        tecnico: '',
        servico: '',
        problemaIdentificado: '',
        intervencaoRealizada: '',
        recomendacoes: '',
        estadoFinal: 'resolvido',
        satisfacaoCliente: 4,
        tempoGasto: 2,
        observacoes: '',
        materiaisUtilizados: [],
        status: 'rascunho'
      })
    }
  }, [relatorio])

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
            {relatorio ? 'Editar Relatório' : 'Novo Relatório'}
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
          {/* Informações Básicas */}
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold text-ink">Ordem de Serviço *</label>
              <select
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                value={formData.ordemServicoId}
                onChange={(e) => {
                  const ordem = ordensDisponiveis.find(o => o.id === e.target.value)
                  setFormData({
                    ...formData,
                    ordemServicoId: e.target.value,
                    cliente: ordem?.cliente || '',
                    servico: ordem?.servico || ''
                  })
                }}
                required
                disabled={!!relatorio}
              >
                <option value="">Selecione uma OS...</option>
                {ordensDisponiveis.map(o => (
                  <option key={o.id} value={o.id}>
                    {o.codigo} - {o.cliente} ({o.servico})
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
              <label className="block text-sm font-semibold text-ink">Cliente</label>
              <input
                type="text"
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm bg-gray-50"
                value={formData.cliente || ''}
                disabled
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-ink">Serviço</label>
              <input
                type="text"
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm bg-gray-50"
                value={formData.servico || ''}
                disabled
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-ink">Estado Final *</label>
              <select
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                value={formData.estadoFinal}
                onChange={(e) => setFormData({ ...formData, estadoFinal: e.target.value as any })}
                required
              >
                <option value="resolvido">✅ Resolvido</option>
                <option value="parcial">⚠️ Parcialmente Resolvido</option>
                <option value="nao_resolvido">❌ Não Resolvido</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-ink">Status</label>
              <select
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
              >
                <option value="rascunho">Rascunho</option>
                <option value="finalizado">Finalizado</option>
                <option value="entregue">Entregue</option>
                <option value="arquivado">Arquivado</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-ink">Tempo Gasto (horas) *</label>
              <input
                type="number"
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                value={formData.tempoGasto || 2}
                onChange={(e) => setFormData({ ...formData, tempoGasto: parseFloat(e.target.value) || 0 })}
                min="0.5"
                step="0.5"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-ink">Satisfação do Cliente</label>
              <select
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                value={formData.satisfacaoCliente || 4}
                onChange={(e) => setFormData({ ...formData, satisfacaoCliente: parseInt(e.target.value) })}
              >
                <option value="5">⭐⭐⭐⭐⭐ - Excelente</option>
                <option value="4">⭐⭐⭐⭐ - Muito Bom</option>
                <option value="3">⭐⭐⭐ - Bom</option>
                <option value="2">⭐⭐ - Regular</option>
                <option value="1">⭐ - Ruim</option>
              </select>
            </div>
          </div>

          {/* Problema Identificado */}
          <div>
            <label className="block text-sm font-semibold text-ink">Problema Identificado *</label>
            <textarea
              className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
              rows={2}
              value={formData.problemaIdentificado || ''}
              onChange={(e) => setFormData({ ...formData, problemaIdentificado: e.target.value })}
              required
              placeholder="Descreva o problema identificado..."
            />
          </div>

          {/* Intervenção Realizada */}
          <div>
            <label className="block text-sm font-semibold text-ink">Intervenção Realizada *</label>
            <textarea
              className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
              rows={2}
              value={formData.intervencaoRealizada || ''}
              onChange={(e) => setFormData({ ...formData, intervencaoRealizada: e.target.value })}
              required
              placeholder="Descreva a intervenção realizada..."
            />
          </div>

          {/* Recomendações */}
          <div>
            <label className="block text-sm font-semibold text-ink">Recomendações</label>
            <textarea
              className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
              rows={2}
              value={formData.recomendacoes || ''}
              onChange={(e) => setFormData({ ...formData, recomendacoes: e.target.value })}
              placeholder="Recomendações para o cliente..."
            />
          </div>

          {/* Materiais Utilizados */}
          <div>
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

          {/* Observações */}
          <div>
            <label className="block text-sm font-semibold text-ink">Observações</label>
            <textarea
              className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
              rows={2}
              value={formData.observacoes || ''}
              onChange={(e) => setFormData({ ...formData, observacoes: e.target.value })}
              placeholder="Observações adicionais..."
            />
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
              {relatorio ? 'Salvar Alterações' : 'Criar Relatório'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}

// Modal de Visualização
const VisualizacaoRelatorioModal = ({
  relatorio,
  onClose,
  onEdit,
  onDelete,
  onStatusChange,
  onExport
}: {
  relatorio: Relatorio | null
  onClose: () => void
  onEdit: (relatorio: Relatorio) => void
  onDelete: (id: string) => void
  onStatusChange: (id: string, status: string) => void
  onExport: (relatorio: Relatorio) => void
}) => {
  if (!relatorio) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-xl bg-white p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between border-b border-line pb-4">
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <h2 className="font-display text-xl font-bold text-ink">
                {relatorio.codigo}
              </h2>
              <StatusRelatorioBadge status={relatorio.status} />
              <EstadoFinalBadge estado={relatorio.estadoFinal} />
            </div>
            <p className="mt-1 text-sm text-muted">{relatorio.cliente}</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-muted hover:bg-brand-50 hover:text-ink"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        <div className="mt-4 space-y-6">
          {/* Informações Gerais */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">OS</p>
              <p className="mt-1 text-sm text-ink">{relatorio.ordemServicoCodigo}</p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Chamado</p>
              <p className="mt-1 text-sm text-ink">{relatorio.chamadoCodigo}</p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Técnico</p>
              <p className="mt-1 text-sm text-ink">{relatorio.tecnico}</p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Serviço</p>
              <p className="mt-1 text-sm text-ink">{relatorio.servico}</p>
            </div>
          </div>

          {/* Datas e Tempo */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Data Criação</p>
              <p className="mt-1 text-sm text-ink">{new Date(relatorio.dataCriacao).toLocaleDateString('pt-PT')}</p>
            </div>
            {relatorio.dataFinalizacao && (
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Data Finalização</p>
                <p className="mt-1 text-sm text-ink">{new Date(relatorio.dataFinalizacao).toLocaleDateString('pt-PT')}</p>
              </div>
            )}
            {relatorio.dataEntrega && (
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Data Entrega</p>
                <p className="mt-1 text-sm text-ink">{new Date(relatorio.dataEntrega).toLocaleDateString('pt-PT')}</p>
              </div>
            )}
          </div>

          {/* Tags */}
          {relatorio.tags.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Tags</p>
              <div className="mt-1 flex flex-wrap gap-2">
                {relatorio.tags.map(tag => (
                  <span key={tag} className="rounded-full bg-brand-100 px-3 py-1 text-xs text-brand-700">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Problema e Intervenção */}
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Problema Identificado</p>
              <div className="mt-1 rounded-lg border border-line bg-brand-50/50 p-3">
                <p className="text-sm text-ink">{relatorio.problemaIdentificado}</p>
              </div>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Intervenção Realizada</p>
              <div className="mt-1 rounded-lg border border-line bg-brand-50/50 p-3">
                <p className="text-sm text-ink">{relatorio.intervencaoRealizada}</p>
              </div>
            </div>
          </div>

          {/* Recomendações */}
          {relatorio.recomendacoes && (
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Recomendações</p>
              <div className="mt-1 rounded-lg border border-line bg-amber-50/50 p-3">
                <p className="text-sm text-ink">{relatorio.recomendacoes}</p>
              </div>
            </div>
          )}

          {/* Métricas */}
          <div className="grid gap-4 sm:grid-cols-4">
            <div className="rounded-lg border border-line bg-brand-50/50 p-3 text-center">
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Tempo Gasto</p>
              <p className="mt-1 text-xl font-bold text-ink">{relatorio.tempoGasto}h</p>
            </div>
            <div className="rounded-lg border border-line bg-brand-50/50 p-3 text-center">
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Satisfação</p>
              <div className="mt-1 flex justify-center">
                <EstrelasSatisfacao nota={relatorio.satisfacaoCliente} size="md" />
              </div>
            </div>
            <div className="rounded-lg border border-line bg-brand-50/50 p-3 text-center">
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Eficiência</p>
              <p className="mt-1 text-xl font-bold text-ink">{relatorio.metricas.eficiencia}%</p>
            </div>
            <div className="rounded-lg border border-line bg-brand-50/50 p-3 text-center">
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Custo Total</p>
              <p className="mt-1 text-xl font-bold text-brand-700">
                {new Intl.NumberFormat('pt-AO', {
                  style: 'currency',
                  currency: 'AOA',
                  minimumFractionDigits: 0,
                  maximumFractionDigits: 0
                }).format(relatorio.metricas.custoTotal)}
              </p>
            </div>
          </div>

          {/* Materiais */}
          {relatorio.materiaisUtilizados.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Materiais Utilizados</p>
              <div className="mt-1 flex flex-wrap gap-2">
                {relatorio.materiaisUtilizados.map((material, index) => (
                  <span key={index} className="rounded-full bg-brand-100 px-3 py-1 text-sm text-brand-700">
                    {material}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Feedback do Cliente */}
          {relatorio.feedbackCliente && (
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Feedback do Cliente</p>
              <div className="mt-1 rounded-lg border border-line bg-green-50/50 p-3">
                <p className="text-sm italic text-ink">"{relatorio.feedbackCliente}"</p>
              </div>
            </div>
          )}

          {/* Observações */}
          {relatorio.observacoes && (
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Observações</p>
              <p className="mt-1 text-sm text-ink">{relatorio.observacoes}</p>
            </div>
          )}

          {/* Assinaturas */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-ink">Técnico:</span>
              {relatorio.assinaturaTecnico ? (
                <span className="text-sm text-green-600">✓ Assinado</span>
              ) : (
                <span className="text-sm text-muted">⏳ Pendente</span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-ink">Cliente:</span>
              {relatorio.assinaturaCliente ? (
                <span className="text-sm text-green-600">✓ Assinado</span>
              ) : (
                <span className="text-sm text-muted">⏳ Pendente</span>
              )}
            </div>
          </div>

          {/* Anexos */}
          {relatorio.anexos.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Anexos</p>
              <div className="mt-1 flex flex-wrap gap-2">
                {relatorio.anexos.map((anexo, index) => (
                  <span key={index} className="inline-flex items-center gap-1 rounded-lg border border-line px-3 py-1 text-sm">
                    <PaperClipIcon className="h-4 w-4 text-muted" />
                    {anexo}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Histórico */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Histórico</p>
            <div className="mt-2 flow-root">
              <ul className="-mb-8">
                {relatorio.historico.map((evento, index) => (
                  <li key={evento.id}>
                    <div className="relative pb-8">
                      {index < relatorio.historico.length - 1 && (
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
                            <p className="text-sm font-semibold text-ink">{evento.acao}</p>
                            <p className="text-xs text-muted">{new Date(evento.data).toLocaleString()}</p>
                          </div>
                          <p className="text-sm text-muted">{evento.descricao}</p>
                          <p className="text-xs text-brand-700">por {evento.usuario}</p>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Ações */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <div className="flex flex-wrap gap-2">
              {relatorio.status === 'rascunho' && (
                <button
                  onClick={() => onStatusChange(relatorio.id, 'finalizado')}
                  className="rounded-lg bg-blue-500 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-600"
                >
                  <CheckCircleIcon className="mr-1 inline h-4 w-4" />
                  Finalizar
                </button>
              )}
              {relatorio.status === 'finalizado' && (
                <button
                  onClick={() => onStatusChange(relatorio.id, 'entregue')}
                  className="rounded-lg bg-green-500 px-4 py-2 text-sm font-semibold text-white hover:bg-green-600"
                >
                  <EnvelopeIcon className="mr-1 inline h-4 w-4" />
                  Entregar ao Cliente
                </button>
              )}
              {relatorio.status === 'entregue' && (
                <button
                  onClick={() => onStatusChange(relatorio.id, 'arquivado')}
                  className="rounded-lg bg-purple-500 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-600"
                >
                  <DocumentTextIcon className="mr-1 inline h-4 w-4" />
                  Arquivar
                </button>
              )}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => onExport(relatorio)}
                className="rounded-lg border border-line px-4 py-2 text-sm font-semibold text-ink hover:bg-brand-50"
              >
                <ArrowDownTrayIcon className="mr-1 inline h-4 w-4" />
                Exportar
              </button>
              <button
                onClick={() => window.print()}
                className="rounded-lg border border-line px-4 py-2 text-sm font-semibold text-ink hover:bg-brand-50"
              >
                <PrinterIcon className="mr-1 inline h-4 w-4" />
                Imprimir
              </button>
              <button
                onClick={() => {
                  onEdit(relatorio)
                  onClose()
                }}
                className="rounded-lg border border-line px-4 py-2 text-sm font-semibold text-ink hover:bg-brand-50"
              >
                <PencilIcon className="mr-1 inline h-4 w-4" />
                Editar
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

// ==================== PÁGINA PRINCIPAL ====================
export default function RelatoriosPage() {
  const [relatorios, setRelatorios] = useState<Relatorio[]>(RELATORIOS_MOCK)
  const [filtros, setFiltros] = useState<FiltrosRelatorio>({
    status: [],
    tecnico: [],
    cliente: [],
    servico: [],
    estadoFinal: [],
    busca: ''
  })
  const [filtrosAbertos, setFiltrosAbertos] = useState(false)
  const [modalAberto, setModalAberto] = useState(false)
  const [relatorioSelecionado, setRelatorioSelecionado] = useState<Relatorio | undefined>()
  const [visualizacaoRelatorio, setVisualizacaoRelatorio] = useState<Relatorio | null>(null)
  const [ordenacao, setOrdenacao] = useState<{ campo: keyof Relatorio; direcao: 'asc' | 'desc' }>({
    campo: 'dataCriacao',
    direcao: 'desc'
  })
  const [viewMode, setViewMode] = useState<'lista' | 'cards'>('lista')

  // Ordens disponíveis para relatório
  const ordensDisponiveis = useMemo(() => {
    const relatoriosUsados = new Set(relatorios.map(r => r.ordemServicoId))
    return [
      { id: 'os-0001', codigo: 'UONDO-OS-0001/2026', cliente: 'Escritório Central', servico: 'UONDO Network' },
      { id: 'os-0002', codigo: 'UONDO-OS-0002/2026', cliente: 'Clínica Esperança', servico: 'UONDO Fix' },
      { id: 'os-0003', codigo: 'UONDO-OS-0003/2026', cliente: 'Colégio Futuro', servico: 'UONDO Care' },
    ].filter(o => !relatoriosUsados.has(o.id))
  }, [relatorios])

  // Filtragem e ordenação
  const relatoriosFiltrados = useMemo(() => {
    let resultado = [...relatorios]

    // Busca
    if (filtros.busca) {
      const busca = filtros.busca.toLowerCase()
      resultado = resultado.filter(r =>
        r.codigo.toLowerCase().includes(busca) ||
        r.cliente.toLowerCase().includes(busca) ||
        r.chamadoCodigo.toLowerCase().includes(busca) ||
        r.tecnico.toLowerCase().includes(busca) ||
        r.servico.toLowerCase().includes(busca)
      )
    }

    // Filtros
    if (filtros.status.length > 0) {
      resultado = resultado.filter(r => filtros.status.includes(r.status))
    }
    if (filtros.tecnico.length > 0) {
      resultado = resultado.filter(r => filtros.tecnico.includes(r.tecnico))
    }
    if (filtros.cliente.length > 0) {
      resultado = resultado.filter(r => filtros.cliente.includes(r.cliente))
    }
    if (filtros.servico.length > 0) {
      resultado = resultado.filter(r => filtros.servico.includes(r.servico))
    }
    if (filtros.estadoFinal.length > 0) {
      resultado = resultado.filter(r => filtros.estadoFinal.includes(r.estadoFinal))
    }
    if (filtros.satisfacaoMin) {
      resultado = resultado.filter(r => r.satisfacaoCliente >= (filtros.satisfacaoMin || 0))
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
  }, [relatorios, filtros, ordenacao])

  // Estatísticas
  const stats = useMemo(() => {
    const total = relatorios.length
    const finalizados = relatorios.filter(r => r.status !== 'rascunho').length
    const entregues = relatorios.filter(r => r.status === 'entregue').length
    const resolvidos = relatorios.filter(r => r.estadoFinal === 'resolvido').length
    const satisfacaoMedia = relatorios
      .filter(r => r.satisfacaoCliente)
      .reduce((acc, r) => acc + r.satisfacaoCliente, 0) / (relatorios.filter(r => r.satisfacaoCliente).length || 1)

    return { total, finalizados, entregues, resolvidos, satisfacaoMedia }
  }, [relatorios])

  // Handlers
  const handleSaveRelatorio = (data: Partial<Relatorio>) => {
    if (relatorioSelecionado) {
      // Editar
      setRelatorios(relatorios.map(r =>
        r.id === relatorioSelecionado.id
          ? { ...r, ...data }
          : r
      ))
    } else {
      // Criar novo
      const ordem = ordensDisponiveis.find(o => o.id === data.ordemServicoId)
      const novoRelatorio: Relatorio = {
        id: `rel-${String(relatorios.length + 1).padStart(4, '0')}`,
        codigo: `UONDO-RPT-${String(relatorios.length + 1).padStart(4, '0')}/2026`,
        ordemServicoId: data.ordemServicoId || '',
        ordemServicoCodigo: ordem?.codigo || '',
        chamadoId: `ch-${String(relatorios.length + 1).padStart(4, '0')}`,
        chamadoCodigo: `UONDO-CH-${String(relatorios.length + 1).padStart(4, '0')}/2026`,
        cliente: data.cliente || '',
        clienteId: `cli-${Date.now()}`,
        tecnico: data.tecnico || '',
        tecnicoId: `tec-${Date.now()}`,
        servico: data.servico || '',
        status: data.status as any || 'rascunho',
        dataCriacao: new Date().toISOString(),
        problemaIdentificado: data.problemaIdentificado || '',
        intervencaoRealizada: data.intervencaoRealizada || '',
        recomendacoes: data.recomendacoes || '',
        estadoFinal: data.estadoFinal as any || 'resolvido',
        materiaisUtilizados: data.materiaisUtilizados || [],
        tempoGasto: data.tempoGasto || 2,
        satisfacaoCliente: data.satisfacaoCliente || 4,
        anexos: [],
        observacoes: data.observacoes || '',
        assinaturaTecnico: false,
        assinaturaCliente: false,
        historico: [{
          id: `hist-${Date.now()}`,
          data: new Date().toISOString(),
          acao: 'Criação',
          usuario: data.tecnico || 'Sistema',
          descricao: 'Relatório criado'
        }],
        metricas: {
          tempoEfetivo: data.tempoGasto || 2,
          custoTotal: 0,
          economias: 0,
          eficiencia: 0
        },
        tags: [data.servico || '']
      }
      setRelatorios([novoRelatorio, ...relatorios])
    }
    setModalAberto(false)
    setRelatorioSelecionado(undefined)
  }

  const handleDeleteRelatorio = (id: string) => {
    if (confirm('Tem certeza que deseja excluir este relatório?')) {
      setRelatorios(relatorios.filter(r => r.id !== id))
    }
  }

  const handleEditRelatorio = (relatorio: Relatorio) => {
    setRelatorioSelecionado(relatorio)
    setModalAberto(true)
  }

  const handleStatusChange = (id: string, novoStatus: string) => {
    setRelatorios(relatorios.map(r => {
      if (r.id === id) {
        const historicoNovo: HistoricoRelatorio = {
          id: `hist-${Date.now()}`,
          data: new Date().toISOString(),
          acao: `Status alterado para ${novoStatus}`,
          usuario: 'Sistema',
          descricao: `Relatório ${novoStatus === 'finalizado' ? 'finalizado' : novoStatus === 'entregue' ? 'entregue ao cliente' : 'arquivado'}`
        }
        return {
          ...r,
          status: novoStatus as any,
          dataFinalizacao: novoStatus === 'finalizado' ? new Date().toISOString() : r.dataFinalizacao,
          dataEntrega: novoStatus === 'entregue' ? new Date().toISOString() : r.dataEntrega,
          historico: [...r.historico, historicoNovo]
        }
      }
      return r
    }))
  }

  const handleExportRelatorio = (relatorio: Relatorio) => {
    // Simular exportação
    alert(`Exportando ${relatorio.codigo}...`)
  }

  // Opções para filtros
  const opcoesStatus = Array.from(new Set(relatorios.map(r => r.status)))
  const opcoesTecnicos = Array.from(new Set(relatorios.map(r => r.tecnico)))
  const opcoesClientes = Array.from(new Set(relatorios.map(r => r.cliente)))
  const opcoesServicos = Array.from(new Set(relatorios.map(r => r.servico)))
  const opcoesEstados = Array.from(new Set(relatorios.map(r => r.estadoFinal)))

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink">
            Relatórios
          </h1>
          <p className="mt-1 text-muted">
            Documentação e análise de serviços técnicos
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setViewMode(viewMode === 'lista' ? 'cards' : 'lista')}
            className="flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-sm text-ink hover:bg-brand-50"
          >
            {viewMode === 'lista' ? (
              <>
                <PresentationChartLineIcon className="h-4 w-4" />
                Cards
              </>
            ) : (
              <>
                <DocumentTextIcon className="h-4 w-4" />
                Lista
              </>
            )}
          </button>
          <button
            onClick={() => {
              setRelatorioSelecionado(undefined)
              setModalAberto(true)
            }}
            className="flex items-center gap-2 rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-white shadow-lift transition-all hover:bg-brand-700"
          >
            <PlusIcon className="h-5 w-5" />
            Novo Relatório
          </button>
        </div>
      </header>

      {/* Stats */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="rounded-lg border border-line bg-white/75 p-4 shadow-soft">
          <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Total</p>
          <strong className="mt-1 block text-2xl text-ink">{stats.total}</strong>
        </div>
        <div className="rounded-lg border border-line bg-white/75 p-4 shadow-soft">
          <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Finalizados</p>
          <strong className="mt-1 block text-2xl text-blue-600">{stats.finalizados}</strong>
        </div>
        <div className="rounded-lg border border-line bg-white/75 p-4 shadow-soft">
          <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Entregues</p>
          <strong className="mt-1 block text-2xl text-green-600">{stats.entregues}</strong>
        </div>
        <div className="rounded-lg border border-line bg-white/75 p-4 shadow-soft">
          <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Resolvidos</p>
          <strong className="mt-1 block text-2xl text-emerald-600">{stats.resolvidos}</strong>
        </div>
        <div className="rounded-lg border border-line bg-white/75 p-4 shadow-soft">
          <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Satisfação Média</p>
          <div className="mt-1">
            <EstrelasSatisfacao nota={Math.round(stats.satisfacaoMedia)} size="md" />
            <p className="text-xs text-muted">{stats.satisfacaoMedia.toFixed(1)} / 5</p>
          </div>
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
                placeholder="Buscar por código, cliente, técnico..."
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
              tecnico: [],
              cliente: [],
              servico: [],
              estadoFinal: [],
              busca: '',
              satisfacaoMin: undefined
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
              <div className="mt-2 space-y-1 max-h-32 overflow-y-auto">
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
                    <StatusRelatorioBadge status={status} />
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-[0.10em] text-muted">Técnico</label>
              <div className="mt-2 space-y-1 max-h-32 overflow-y-auto">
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
              <label className="block text-xs font-bold uppercase tracking-[0.10em] text-muted">Cliente</label>
              <div className="mt-2 space-y-1 max-h-32 overflow-y-auto">
                {opcoesClientes.map(cliente => (
                  <label key={cliente} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={filtros.cliente.includes(cliente)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFiltros({ ...filtros, cliente: [...filtros.cliente, cliente] })
                        } else {
                          setFiltros({ ...filtros, cliente: filtros.cliente.filter(c => c !== cliente) })
                        }
                      }}
                      className="rounded border-line text-brand-500 focus:ring-brand-500"
                    />
                    {cliente}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-[0.10em] text-muted">Estado Final</label>
              <div className="mt-2 space-y-1">
                {opcoesEstados.map(estado => (
                  <label key={estado} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={filtros.estadoFinal.includes(estado)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFiltros({ ...filtros, estadoFinal: [...filtros.estadoFinal, estado] })
                        } else {
                          setFiltros({ ...filtros, estadoFinal: filtros.estadoFinal.filter(e => e !== estado) })
                        }
                      }}
                      className="rounded border-line text-brand-500 focus:ring-brand-500"
                    />
                    <EstadoFinalBadge estado={estado} />
                  </label>
                ))}
              </div>
            </div>

            <div className="sm:col-span-2 lg:col-span-4">
              <label className="block text-xs font-bold uppercase tracking-[0.10em] text-muted">
                Satisfação Mínima: {filtros.satisfacaoMin || 'Todas'}
              </label>
              <input
                type="range"
                min="1"
                max="5"
                step="1"
                className="mt-1 w-full"
                value={filtros.satisfacaoMin || 1}
                onChange={(e) => setFiltros({ ...filtros, satisfacaoMin: parseInt(e.target.value) })}
              />
              <div className="flex justify-between text-xs text-muted">
                <span>1 ⭐</span>
                <span>2 ⭐</span>
                <span>3 ⭐</span>
                <span>4 ⭐</span>
                <span>5 ⭐</span>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Modo Cards ou Lista */}
      {viewMode === 'cards' ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {relatoriosFiltrados.map((relatorio, index) => (
            <motion.div
              key={relatorio.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -4 }}
              className="cursor-pointer rounded-lg border border-line bg-white/75 p-4 shadow-soft transition-all hover:shadow-lift"
              onClick={() => setVisualizacaoRelatorio(relatorio)}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-medium text-muted">{relatorio.codigo}</p>
                  <h3 className="mt-0.5 text-sm font-semibold text-ink">{relatorio.cliente}</h3>
                </div>
                <StatusRelatorioBadge status={relatorio.status} />
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                <span className="rounded-full bg-brand-100 px-2 py-0.5 text-xs text-brand-700">
                  {relatorio.servico}
                </span>
                <EstadoFinalBadge estado={relatorio.estadoFinal} />
              </div>

              <div className="mt-3 flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <UserIcon className="h-4 w-4 text-muted" />
                  <span className="text-muted">{relatorio.tecnico}</span>
                </div>
                <EstrelasSatisfacao nota={relatorio.satisfacaoCliente} />
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-line pt-3 text-xs text-muted">
                <span>{new Date(relatorio.dataCriacao).toLocaleDateString('pt-PT')}</span>
                <span>{relatorio.tempoGasto}h</span>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="overflow-hidden rounded-lg border border-line bg-white/75 shadow-soft">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-line bg-brand-50/70">
                  {[
                    { campo: 'codigo', label: 'Relatório' },
                    { campo: 'cliente', label: 'Cliente' },
                    { campo: 'servico', label: 'Serviço' },
                    { campo: 'tecnico', label: 'Técnico' },
                    { campo: 'status', label: 'Status' },
                    { campo: 'estadoFinal', label: 'Resultado' },
                    { campo: 'satisfacaoCliente', label: 'Satisfação' },
                    { campo: 'tempoGasto', label: 'Tempo' },
                    { campo: 'acoes', label: 'Ações' },
                  ].map(({ campo, label }) => (
                    <th
                      key={campo}
                      onClick={() => {
                        if (campo !== 'acoes') {
                          setOrdenacao({
                            campo: campo as keyof Relatorio,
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
                {relatoriosFiltrados.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="px-4 py-8 text-center text-muted">
                      Nenhum relatório encontrado
                    </td>
                  </tr>
                ) : (
                  relatoriosFiltrados.map((relatorio, index) => (
                    <motion.tr
                      key={relatorio.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.03 }}
                      whileHover={{ backgroundColor: 'rgba(111, 131, 115, 0.04)' }}
                      className="transition-colors cursor-pointer"
                      onClick={() => setVisualizacaoRelatorio(relatorio)}
                    >
                      <td className="px-4 py-3">
                        <p className="text-xs font-medium text-ink">{relatorio.codigo}</p>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <BuildingOfficeIcon className="h-4 w-4 text-muted" />
                          <span className="text-sm text-ink">{relatorio.cliente}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-sm text-muted">{relatorio.servico}</p>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <UserIcon className="h-4 w-4 text-muted" />
                          <span className="text-sm text-ink">{relatorio.tecnico}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <StatusRelatorioBadge status={relatorio.status} />
                      </td>
                      <td className="px-4 py-3">
                        <EstadoFinalBadge estado={relatorio.estadoFinal} />
                      </td>
                      <td className="px-4 py-3">
                        <EstrelasSatisfacao nota={relatorio.satisfacaoCliente} />
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-sm text-muted">{relatorio.tempoGasto}h</p>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              setVisualizacaoRelatorio(relatorio)
                            }}
                            className="rounded-full p-1.5 text-muted hover:bg-brand-50 hover:text-ink"
                            title="Visualizar"
                          >
                            <EyeIcon className="h-4 w-4" />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              handleEditRelatorio(relatorio)
                            }}
                            className="rounded-full p-1.5 text-muted hover:bg-brand-50 hover:text-ink"
                            title="Editar"
                          >
                            <PencilIcon className="h-4 w-4" />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              handleExportRelatorio(relatorio)
                            }}
                            className="rounded-full p-1.5 text-muted hover:bg-brand-50 hover:text-ink"
                            title="Exportar"
                          >
                            <ArrowDownTrayIcon className="h-4 w-4" />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              if (confirm('Tem certeza que deseja excluir este relatório?')) {
                                handleDeleteRelatorio(relatorio.id)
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

          <div className="flex items-center justify-between border-t border-line px-4 py-3">
            <p className="text-sm text-muted">
              Mostrando {relatoriosFiltrados.length} de {relatorios.length} relatórios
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
      )}

      {/* Modais */}
      <ModalRelatorio
        isOpen={modalAberto}
        onClose={() => {
          setModalAberto(false)
          setRelatorioSelecionado(undefined)
        }}
        relatorio={relatorioSelecionado}
        onSave={handleSaveRelatorio}
        ordensDisponiveis={ordensDisponiveis}
      />

      <VisualizacaoRelatorioModal
        relatorio={visualizacaoRelatorio}
        onClose={() => setVisualizacaoRelatorio(null)}
        onEdit={handleEditRelatorio}
        onDelete={handleDeleteRelatorio}
        onStatusChange={handleStatusChange}
        onExport={handleExportRelatorio}
      />
    </div>
  )
}