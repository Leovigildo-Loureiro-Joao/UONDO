// OrdensServicoPage.tsx - Tela completa de gestão de ordens de serviço
import { motion } from 'motion/react'
import { useState, useEffect, useMemo } from 'react'
import {
  PlusIcon, MagnifyingGlassIcon, FunnelIcon,
  XMarkIcon, ChevronDownIcon, ChevronUpIcon,
  ClipboardDocumentCheckIcon, DocumentTextIcon,
  CheckCircleIcon, ExclamationTriangleIcon,
  PencilIcon, TrashIcon, EyeIcon,
  CalendarIcon, PaperClipIcon, UserIcon,
  BuildingOfficeIcon, ClockIcon, PlayIcon,
  PauseIcon, StopIcon, ArrowPathIcon,
  PrinterIcon, EnvelopeIcon, TruckIcon,
  WrenchScrewdriverIcon, CheckBadgeIcon,
  ChartBarIcon, FlagIcon
} from '@heroicons/react/24/outline'

// ==================== TIPOS ====================
interface EquipamentoOS {
  id: string
  nome: string
  quantidade: number
  modelo?: string
  serie?: string
  observacoes?: string
}

interface TarefaOS {
  id: string
  descricao: string
  concluida: boolean
  dataConclusao?: string
  observacoes?: string
}

interface OrdemServico {
  id: string
  codigo: string
  orcamentoId: string
  orcamentoCodigo: string
  chamadoId: string
  chamadoCodigo: string
  cliente: string
  clienteId: string
  tecnicoResponsavel: string
  tecnicoId: string
  equipe: string[]
  status: 'pendente' | 'em_andamento' | 'pausada' | 'concluida' | 'cancelada'
  prioridade: string
  servico: string
  descricao: string
  dataCriacao: string
  dataInicio?: string
  dataPrevisaoConclusao: string
  dataConclusao?: string
  tempoEstimado: number // em horas
  tempoGasto?: number // em horas
  equipamentos: EquipamentoOS[]
  tarefas: TarefaOS[]
  anexos: string[]
  observacoes: string
  assinaturaCliente?: string
  assinaturaTecnico?: string
  historico: HistoricoOS[]
  valorTotal: number
  moeda: string
  garantia?: string
  instrucoesEspeciais?: string
}

interface HistoricoOS {
  id: string
  data: string
  acao: string
  usuario: string
  descricao: string
  dadosAnteriores?: any
  dadosNovos?: any
}

interface FiltrosOS {
  status: string[]
  tecnico: string[]
  cliente: string[]
  servico: string[]
  prioridade: string[]
  dataInicio?: string
  dataFim?: string
  busca: string
}

// ==================== DADOS MOCK ====================
const GERAR_ORDENS_MOCK = (): OrdemServico[] => {
  const clientes = [
    { id: 'cli1', nome: 'Escritório Central' },
    { id: 'cli2', nome: 'Clínica Esperança' },
    { id: 'cli3', nome: 'Colégio Futuro' },
    { id: 'cli4', nome: 'Loja Tech Center' },
    { id: 'cli5', nome: 'Escola Primária' },
  ]
  const tecnicos = ['Carlos', 'Ana', 'Pedro', 'João', 'Maria']
  const equipes = [
    ['Carlos', 'João'],
    ['Ana', 'Pedro'],
    ['Maria', 'Carlos'],
    ['Pedro', 'Ana'],
    ['João', 'Maria']
  ]
  const statuses = ['pendente', 'em_andamento', 'pausada', 'concluida', 'cancelada']
  const prioridades = ['Crítica', 'Alta', 'Média', 'Baixa']
  const servicos = ['UONDO Network', 'UONDO Fix', 'UONDO Care', 'UONDO Cloud', 'UONDO Security']
  const equipamentosNomes = ['Switch', 'Roteador', 'Servidor', 'Cabo de Rede', 'Conector', 'Fonte', 'HDMI', 'Monitor']
  
  const ordens: OrdemServico[] = []
  const hoje = new Date()

  for (let i = 0; i < 20; i++) {
    const data = new Date(hoje)
    data.setDate(data.getDate() - Math.floor(Math.random() * 20))
    
    const cliente = clientes[Math.floor(Math.random() * clientes.length)]
    const tecnico = tecnicos[Math.floor(Math.random() * tecnicos.length)]
    const equipe = equipes[Math.floor(Math.random() * equipes.length)]
    const status = statuses[Math.floor(Math.random() * statuses.length)]
    const prioridade = prioridades[Math.floor(Math.random() * prioridades.length)]
    const servico = servicos[Math.floor(Math.random() * servicos.length)]
    
    // Data previsão conclusão
    const dataPrevisao = new Date(data)
    dataPrevisao.setDate(dataPrevisao.getDate() + Math.floor(Math.random() * 7) + 3)
    
    // Equipamentos
    const numEquipamentos = Math.floor(Math.random() * 3) + 1
    const equipamentos: EquipamentoOS[] = []
    for (let j = 0; j < numEquipamentos; j++) {
      equipamentos.push({
        id: `eq-${i}-${j}`,
        nome: equipamentosNomes[Math.floor(Math.random() * equipamentosNomes.length)],
        quantidade: Math.floor(Math.random() * 3) + 1,
        modelo: `Modelo-${String.fromCharCode(65 + Math.floor(Math.random() * 26))}`,
        serie: `SN-${String(Math.floor(Math.random() * 10000)).padStart(4, '0')}`,
        observacoes: Math.random() > 0.5 ? 'Em bom estado' : 'Necessita revisão'
      })
    }
    
    // Tarefas
    const tarefasBase = [
      'Verificar condições do equipamento',
      'Realizar diagnóstico inicial',
      'Aplicar solução técnica',
      'Testar funcionalidade',
      'Documentar procedimentos',
      'Validar com cliente'
    ]
    const numTarefas = Math.floor(Math.random() * 4) + 2
    const tarefas: TarefaOS[] = []
    for (let j = 0; j < numTarefas; j++) {
      const concluida = status === 'concluida' ? Math.random() > 0.3 : Math.random() > 0.7
      tarefas.push({
        id: `task-${i}-${j}`,
        descricao: tarefasBase[j % tarefasBase.length],
        concluida,
        dataConclusao: concluida ? new Date(data.getTime() + 86400000 * (j + 1)).toISOString() : undefined,
        observacoes: Math.random() > 0.5 ? 'Concluído com sucesso' : undefined
      })
    }
    
    // Histórico
    const historico: HistoricoOS[] = [
      {
        id: `hist-${i}-1`,
        data: data.toISOString(),
        acao: 'Criação',
        usuario: 'Sistema',
        descricao: 'Ordem de serviço criada a partir do orçamento'
      }
    ]
    
    if (status === 'em_andamento' || status === 'pausada' || status === 'concluida') {
      const dataInicio = new Date(data)
      dataInicio.setDate(dataInicio.getDate() + 1)
      historico.push({
        id: `hist-${i}-2`,
        data: dataInicio.toISOString(),
        acao: 'Início',
        usuario: tecnico,
        descricao: 'Serviço iniciado'
      })
    }
    
    if (status === 'pausada') {
      historico.push({
        id: `hist-${i}-3`,
        data: new Date(data.getTime() + 86400000 * 2).toISOString(),
        acao: 'Pausa',
        usuario: tecnico,
        descricao: 'Serviço pausado: Aguardando peças'
      })
    }
    
    if (status === 'concluida') {
      const dataConclusao = new Date(data)
      dataConclusao.setDate(dataConclusao.getDate() + Math.floor(Math.random() * 5) + 3)
      historico.push({
        id: `hist-${i}-4`,
        data: dataConclusao.toISOString(),
        acao: 'Conclusão',
        usuario: tecnico,
        descricao: 'Serviço concluído com sucesso'
      })
    }

    ordens.push({
      id: `os-${String(i + 1).padStart(4, '0')}`,
      codigo: `UONDO-OS-${String(i + 1).padStart(4, '0')}/2026`,
      orcamentoId: `orc-${String(i + 1).padStart(4, '0')}`,
      orcamentoCodigo: `UONDO-ORC-${String(i + 1).padStart(4, '0')}/2026`,
      chamadoId: `ch-${String(i + 1).padStart(4, '0')}`,
      chamadoCodigo: `UONDO-CH-${String(i + 1).padStart(4, '0')}/2026`,
      cliente: cliente.nome,
      clienteId: cliente.id,
      tecnicoResponsavel: tecnico,
      tecnicoId: `tec-${i + 1}`,
      equipe: equipe,
      status: status as any,
      prioridade,
      servico,
      descricao: `Serviço de ${servico} para ${cliente.nome}`,
      dataCriacao: data.toISOString(),
      dataInicio: status !== 'pendente' ? new Date(data.getTime() + 86400000).toISOString() : undefined,
      dataPrevisaoConclusao: dataPrevisao.toISOString(),
      dataConclusao: status === 'concluida' ? new Date(data.getTime() + 86400000 * 5).toISOString() : undefined,
      tempoEstimado: Math.floor(Math.random() * 8) + 2,
      tempoGasto: status === 'concluida' ? Math.floor(Math.random() * 8) + 2 : undefined,
      equipamentos,
      tarefas,
      anexos: Math.random() > 0.6 ? ['especificacoes.pdf', 'manual.pdf'] : [],
      observacoes: `Ordem de serviço para ${servico}. Observações importantes: ${Math.random() > 0.5 ? 'Cliente solicita atenção especial' : 'Procedimento padrão'}`,
      assinaturaCliente: status === 'concluida' ? 'Assinado' : undefined,
      assinaturaTecnico: status === 'concluida' ? 'Assinado' : undefined,
      historico,
      valorTotal: Math.floor(Math.random() * 300000) + 50000,
      moeda: 'AOA',
      garantia: '30 dias',
      instrucoesEspeciais: Math.random() > 0.5 ? 'Instruções especiais: Atentar para configurações de segurança' : undefined
    })
  }

  return ordens
}

const ORDENS_MOCK = GERAR_ORDENS_MOCK()

// ==================== COMPONENTES ====================

// Badge de Status — cores iguais aos seeds (status_ordens_servico.data.ts):
// aberta=red, agendada=amber, em_execucao=blue,
// pausada=orange, concluida=green, cancelada=gray
const StatusOSBadge = ({ status }: { status: string }) => {
  const configs = {
    aberta: { label: 'Aberta', cor: 'bg-red-500/15 text-red-800 ring-red-500/20', icone: <ClockIcon className="mr-1 h-3 w-3" /> },
    agendada: { label: 'Agendada', cor: 'bg-amber-500/15 text-amber-800 ring-amber-500/20', icone: <ClockIcon className="mr-1 h-3 w-3" /> },
    em_execucao: { label: 'Em Execução', cor: 'bg-blue-500/15 text-blue-800 ring-blue-500/20', icone: <PlayIcon className="mr-1 h-3 w-3" /> },
    pausada: { label: 'Pausada', cor: 'bg-orange-500/15 text-orange-800 ring-orange-500/20', icone: <PauseIcon className="mr-1 h-3 w-3" /> },
    concluida: { label: 'Concluída', cor: 'bg-green-500/15 text-green-800 ring-green-500/20', icone: <CheckCircleIcon className="mr-1 h-3 w-3" /> },
    cancelada: { label: 'Cancelada', cor: 'bg-gray-500/15 text-gray-800 ring-gray-500/20', icone: <XMarkIcon className="mr-1 h-3 w-3" /> },
    // Aliases legados (mock antigo) — mantidos para não quebrar filtros existentes
    pendente: { label: 'Aberta', cor: 'bg-red-500/15 text-red-800 ring-red-500/20', icone: <ClockIcon className="mr-1 h-3 w-3" /> },
    em_andamento: { label: 'Em Execução', cor: 'bg-blue-500/15 text-blue-800 ring-blue-500/20', icone: <PlayIcon className="mr-1 h-3 w-3" /> },
  }

  const config = configs[status as keyof typeof configs] || configs.aberta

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

// Barra de Progresso
const ProgressBar = ({ concluidas, total }: { concluidas: number; total: number }) => {
  const percentual = total > 0 ? (concluidas / total) * 100 : 0
  
  return (
    <div className="w-full">
      <div className="flex items-center justify-between text-xs text-muted">
        <span>{concluidas}/{total} tarefas</span>
        <span>{percentual.toFixed(0)}%</span>
      </div>
      <div className="mt-1 h-1.5 w-full rounded-full bg-brand-100">
        <div
          className="h-full rounded-full bg-brand-500 transition-all duration-500"
          style={{ width: `${percentual}%` }}
        />
      </div>
    </div>
  )
}

// Modal de Criação/Edição
const ModalOrdemServico = ({
  isOpen,
  onClose,
  ordem,
  onSave,
  orcamentosDisponiveis
}: {
  isOpen: boolean
  onClose: () => void
  ordem?: OrdemServico
  onSave: (data: Partial<OrdemServico>) => void
  orcamentosDisponiveis: { id: string; codigo: string; cliente: string; servico: string; valor: number }[]
}) => {
  const [formData, setFormData] = useState<Partial<OrdemServico>>({
    orcamentoId: '',
    cliente: '',
    tecnicoResponsavel: '',
    equipe: [],
    prioridade: 'Média',
    servico: '',
    descricao: '',
    dataPrevisaoConclusao: '',
    tempoEstimado: 4,
    observacoes: '',
    instrucoesEspeciais: '',
    garantia: '30 dias'
  })

  const [novaTarefa, setNovaTarefa] = useState('')
  const [novoEquipamento, setNovoEquipamento] = useState<Partial<EquipamentoOS>>({
    nome: '',
    quantidade: 1
  })

  useEffect(() => {
    if (ordem) {
      setFormData(ordem)
    } else {
      const dataPrevisao = new Date()
      dataPrevisao.setDate(dataPrevisao.getDate() + 7)
      setFormData({
        orcamentoId: '',
        cliente: '',
        tecnicoResponsavel: '',
        equipe: [],
        prioridade: 'Média',
        servico: '',
        descricao: '',
        dataPrevisaoConclusao: dataPrevisao.toISOString().split('T')[0],
        tempoEstimado: 4,
        observacoes: '',
        instrucoesEspeciais: '',
        garantia: '30 dias',
        tarefas: [],
        equipamentos: []
      })
    }
  }, [ordem])

  if (!isOpen) return null

  const handleAddTarefa = () => {
    if (novaTarefa.trim()) {
      const tarefa: TarefaOS = {
        id: `task-${Date.now()}`,
        descricao: novaTarefa.trim(),
        concluida: false
      }
      setFormData({
        ...formData,
        tarefas: [...(formData.tarefas || []), tarefa]
      })
      setNovaTarefa('')
    }
  }

  const handleRemoveTarefa = (index: number) => {
    setFormData({
      ...formData,
      tarefas: (formData.tarefas || []).filter((_, i) => i !== index)
    })
  }

  const handleAddEquipamento = () => {
    if (novoEquipamento.nome) {
      const equipamento: EquipamentoOS = {
        id: `eq-${Date.now()}`,
        nome: novoEquipamento.nome,
        quantidade: novoEquipamento.quantidade || 1,
        modelo: novoEquipamento.modelo,
        serie: novoEquipamento.serie,
        observacoes: novoEquipamento.observacoes
      }
      setFormData({
        ...formData,
        equipamentos: [...(formData.equipamentos || []), equipamento]
      })
      setNovoEquipamento({
        nome: '',
        quantidade: 1
      })
    }
  }

  const handleRemoveEquipamento = (index: number) => {
    setFormData({
      ...formData,
      equipamentos: (formData.equipamentos || []).filter((_, i) => i !== index)
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-xl bg-white p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-line pb-4">
          <h2 className="font-display text-xl font-bold text-ink">
            {ordem ? 'Editar Ordem de Serviço' : 'Nova Ordem de Serviço'}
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
              <label className="block text-sm font-semibold text-ink">Orçamento *</label>
              <select
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                value={formData.orcamentoId}
                onChange={(e) => {
                  const orcamento = orcamentosDisponiveis.find(o => o.id === e.target.value)
                  setFormData({
                    ...formData,
                    orcamentoId: e.target.value,
                    cliente: orcamento?.cliente || '',
                    servico: orcamento?.servico || '',
                    valorTotal: orcamento?.valor || 0
                  })
                }}
                required
                disabled={!!ordem}
              >
                <option value="">Selecione um orçamento...</option>
                {orcamentosDisponiveis.map(o => (
                  <option key={o.id} value={o.id}>
                    {o.codigo} - {o.cliente} ({o.servico})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-ink">Técnico Responsável *</label>
              <select
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                value={formData.tecnicoResponsavel}
                onChange={(e) => setFormData({ ...formData, tecnicoResponsavel: e.target.value })}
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
              <label className="block text-sm font-semibold text-ink">Prioridade *</label>
              <select
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                value={formData.prioridade}
                onChange={(e) => setFormData({ ...formData, prioridade: e.target.value })}
                required
              >
                <option value="Crítica">Crítica</option>
                <option value="Alta">Alta</option>
                <option value="Média">Média</option>
                <option value="Baixa">Baixa</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-ink">Data Previsão Conclusão</label>
              <input
                type="date"
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                value={formData.dataPrevisaoConclusao?.split('T')[0] || ''}
                onChange={(e) => setFormData({ ...formData, dataPrevisaoConclusao: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-ink">Tempo Estimado (horas)</label>
              <input
                type="number"
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                value={formData.tempoEstimado || 4}
                onChange={(e) => setFormData({ ...formData, tempoEstimado: parseInt(e.target.value) || 0 })}
                min="1"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-ink">Garantia</label>
              <input
                type="text"
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                value={formData.garantia || '30 dias'}
                onChange={(e) => setFormData({ ...formData, garantia: e.target.value })}
                placeholder="Ex: 30 dias"
              />
            </div>
          </div>

          {/* Descrição */}
          <div>
            <label className="block text-sm font-semibold text-ink">Descrição do Serviço *</label>
            <textarea
              className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
              rows={2}
              value={formData.descricao || ''}
              onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
              required
              placeholder="Descreva o serviço a ser executado..."
            />
          </div>

          {/* Equipamentos */}
          <div className="border-t border-line pt-4">
            <h3 className="text-sm font-semibold text-ink">Equipamentos</h3>
            <div className="mt-2 space-y-2">
              {(formData.equipamentos || []).map((eq, index) => (
                <div key={eq.id} className="flex items-center gap-2 rounded-lg border border-line p-2">
                  <span className="flex-1 text-sm text-ink">{eq.nome}</span>
                  <span className="text-sm text-muted">x{eq.quantidade}</span>
                  {eq.modelo && <span className="text-sm text-muted">{eq.modelo}</span>}
                  <button
                    type="button"
                    onClick={() => handleRemoveEquipamento(index)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <XMarkIcon className="h-4 w-4" />
                  </button>
                </div>
              ))}
              <div className="flex flex-wrap gap-2">
                <input
                  type="text"
                  className="flex-1 min-w-[120px] rounded-lg border border-line px-3 py-1.5 text-sm focus:border-brand-500 focus:outline-none"
                  placeholder="Nome do equipamento..."
                  value={novoEquipamento.nome || ''}
                  onChange={(e) => setNovoEquipamento({ ...novoEquipamento, nome: e.target.value })}
                />
                <input
                  type="number"
                  className="w-16 rounded-lg border border-line px-3 py-1.5 text-sm focus:border-brand-500 focus:outline-none"
                  placeholder="Qtd"
                  value={novoEquipamento.quantidade || 1}
                  onChange={(e) => setNovoEquipamento({ ...novoEquipamento, quantidade: parseInt(e.target.value) || 1 })}
                  min="1"
                />
                <input
                  type="text"
                  className="w-32 rounded-lg border border-line px-3 py-1.5 text-sm focus:border-brand-500 focus:outline-none"
                  placeholder="Modelo"
                  value={novoEquipamento.modelo || ''}
                  onChange={(e) => setNovoEquipamento({ ...novoEquipamento, modelo: e.target.value })}
                />
                <button
                  type="button"
                  onClick={handleAddEquipamento}
                  className="rounded-lg bg-brand-500 px-3 py-1.5 text-sm font-semibold text-white hover:bg-brand-700"
                >
                  Adicionar
                </button>
              </div>
            </div>
          </div>

          {/* Tarefas */}
          <div className="border-t border-line pt-4">
            <h3 className="text-sm font-semibold text-ink">Tarefas</h3>
            <div className="mt-2 space-y-2">
              {(formData.tarefas || []).map((tarefa, index) => (
                <div key={tarefa.id} className="flex items-center gap-2 rounded-lg border border-line p-2">
                  <input
                    type="checkbox"
                    className="rounded border-line text-brand-500 focus:ring-brand-500"
                    checked={tarefa.concluida}
                    onChange={(e) => {
                      const novasTarefas = [...(formData.tarefas || [])]
                      novasTarefas[index] = {
                        ...novasTarefas[index],
                        concluida: e.target.checked,
                        dataConclusao: e.target.checked ? new Date().toISOString() : undefined
                      }
                      setFormData({ ...formData, tarefas: novasTarefas })
                    }}
                  />
                  <span className={`flex-1 text-sm ${tarefa.concluida ? 'line-through text-muted' : 'text-ink'}`}>
                    {tarefa.descricao}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRemoveTarefa(index)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <XMarkIcon className="h-4 w-4" />
                  </button>
                </div>
              ))}
              <div className="flex gap-2">
                <input
                  type="text"
                  className="flex-1 rounded-lg border border-line px-3 py-1.5 text-sm focus:border-brand-500 focus:outline-none"
                  placeholder="Nova tarefa..."
                  value={novaTarefa}
                  onChange={(e) => setNovaTarefa(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      handleAddTarefa()
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={handleAddTarefa}
                  className="rounded-lg bg-brand-500 px-3 py-1.5 text-sm font-semibold text-white hover:bg-brand-700"
                >
                  Adicionar
                </button>
              </div>
            </div>
          </div>

          {/* Observações e Instruções */}
          <div className="grid gap-4 md:grid-cols-2">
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
            <div>
              <label className="block text-sm font-semibold text-ink">Instruções Especiais</label>
              <textarea
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                rows={2}
                value={formData.instrucoesEspeciais || ''}
                onChange={(e) => setFormData({ ...formData, instrucoesEspeciais: e.target.value })}
                placeholder="Instruções especiais para execução..."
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
              {ordem ? 'Salvar Alterações' : 'Criar Ordem de Serviço'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}

// Modal de Detalhes
const DetalhesOrdemModal = ({
  ordem,
  onClose,
  onEdit,
  onDelete,
  onStatusChange
}: {
  ordem: OrdemServico | null
  onClose: () => void
  onEdit: (ordem: OrdemServico) => void
  onDelete: (id: string) => void
  onStatusChange: (id: string, status: string) => void
}) => {
  const [tarefaEditando, setTarefaEditando] = useState<string | null>(null)

  if (!ordem) return null

  const tarefasConcluidas = ordem.tarefas.filter(t => t.concluida).length
  const progresso = ordem.tarefas.length > 0 ? (tarefasConcluidas / ordem.tarefas.length) * 100 : 0

  const handleToggleTarefa = (tarefaId: string) => {
    const tarefas = ordem.tarefas.map(t =>
      t.id === tarefaId
        ? { ...t, concluida: !t.concluida, dataConclusao: !t.concluida ? new Date().toISOString() : undefined }
        : t
    )
    // Atualizar no estado global (simulado)
    onStatusChange(ordem.id, ordem.status)
  }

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
                {ordem.codigo}
              </h2>
              <StatusOSBadge status={ordem.status} />
              <PrioridadeBadge prioridade={ordem.prioridade} />
            </div>
            <p className="mt-1 text-sm text-muted">{ordem.cliente}</p>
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
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Orçamento</p>
              <p className="mt-1 text-sm text-ink">{ordem.orcamentoCodigo}</p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Chamado</p>
              <p className="mt-1 text-sm text-ink">{ordem.chamadoCodigo}</p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Técnico</p>
              <p className="mt-1 text-sm text-ink">{ordem.tecnicoResponsavel}</p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Valor</p>
              <p className="mt-1 text-sm font-semibold text-brand-700">
                {new Intl.NumberFormat('pt-AO', {
                  style: 'currency',
                  currency: ordem.moeda,
                  minimumFractionDigits: 0,
                  maximumFractionDigits: 0
                }).format(ordem.valorTotal)}
              </p>
            </div>
          </div>

          {/* Equipe */}
          {ordem.equipe.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Equipe</p>
              <div className="mt-1 flex flex-wrap gap-2">
                {ordem.equipe.map(membro => (
                  <span key={membro} className="rounded-full bg-brand-100 px-3 py-1 text-sm text-brand-700">
                    {membro}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Datas e Tempo */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Data Criação</p>
              <p className="mt-1 text-sm text-ink">{new Date(ordem.dataCriacao).toLocaleDateString('pt-PT')}</p>
            </div>
            {ordem.dataInicio && (
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Data Início</p>
                <p className="mt-1 text-sm text-ink">{new Date(ordem.dataInicio).toLocaleDateString('pt-PT')}</p>
              </div>
            )}
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Previsão Conclusão</p>
              <p className={`mt-1 text-sm ${new Date(ordem.dataPrevisaoConclusao) < new Date() && ordem.status !== 'concluida' ? 'text-red-600' : 'text-ink'}`}>
                {new Date(ordem.dataPrevisaoConclusao).toLocaleDateString('pt-PT')}
              </p>
            </div>
          </div>

          {/* Descrição */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Descrição</p>
            <p className="mt-1 rounded-lg border border-line bg-brand-50/50 p-3 text-sm text-ink">
              {ordem.descricao}
            </p>
          </div>

          {/* Progresso */}
          <div>
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Progresso</p>
              <span className="text-sm font-semibold text-ink">{progresso.toFixed(0)}%</span>
            </div>
            <div className="mt-1 h-2 w-full rounded-full bg-brand-100">
              <div
                className="h-full rounded-full bg-brand-500 transition-all duration-500"
                style={{ width: `${progresso}%` }}
              />
            </div>
          </div>

          {/* Tarefas */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Tarefas</p>
            <div className="mt-2 space-y-2">
              {ordem.tarefas.map((tarefa) => (
                <div
                  key={tarefa.id}
                  className={`flex items-center gap-2 rounded-lg border p-2 ${
                    tarefa.concluida ? 'border-green-200 bg-green-50/50' : 'border-line'
                  }`}
                >
                  <input
                    type="checkbox"
                    className="rounded border-line text-brand-500 focus:ring-brand-500"
                    checked={tarefa.concluida}
                    onChange={() => handleToggleTarefa(tarefa.id)}
                    disabled={ordem.status === 'concluida' || ordem.status === 'cancelada'}
                  />
                  <span className={`flex-1 text-sm ${tarefa.concluida ? 'line-through text-muted' : 'text-ink'}`}>
                    {tarefa.descricao}
                  </span>
                  {tarefa.dataConclusao && (
                    <span className="text-xs text-muted">
                      {new Date(tarefa.dataConclusao).toLocaleDateString('pt-PT')}
                    </span>
                  )}
                  {tarefa.concluida && (
                    <CheckCircleIcon className="h-4 w-4 text-green-500" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Equipamentos */}
          {ordem.equipamentos.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Equipamentos</p>
              <div className="mt-2 overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-line">
                      <th className="px-2 py-1 text-left text-xs font-bold uppercase tracking-[0.05em] text-muted">Nome</th>
                      <th className="px-2 py-1 text-left text-xs font-bold uppercase tracking-[0.05em] text-muted">Qtd</th>
                      <th className="px-2 py-1 text-left text-xs font-bold uppercase tracking-[0.05em] text-muted">Modelo</th>
                      <th className="px-2 py-1 text-left text-xs font-bold uppercase tracking-[0.05em] text-muted">Série</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ordem.equipamentos.map((eq) => (
                      <tr key={eq.id} className="border-b border-line">
                        <td className="px-2 py-1 text-sm text-ink">{eq.nome}</td>
                        <td className="px-2 py-1 text-sm text-ink">{eq.quantidade}</td>
                        <td className="px-2 py-1 text-sm text-muted">{eq.modelo || '-'}</td>
                        <td className="px-2 py-1 text-sm text-muted">{eq.serie || '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Observações e Instruções */}
          <div className="grid gap-4 sm:grid-cols-2">
            {ordem.observacoes && (
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Observações</p>
                <p className="mt-1 text-sm text-ink">{ordem.observacoes}</p>
              </div>
            )}
            {ordem.instrucoesEspeciais && (
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Instruções Especiais</p>
                <p className="mt-1 text-sm text-amber-700">{ordem.instrucoesEspeciais}</p>
              </div>
            )}
          </div>

          {/* Garantia e Assinaturas */}
          <div className="grid gap-4 sm:grid-cols-3">
            {ordem.garantia && (
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Garantia</p>
                <p className="mt-1 text-sm text-ink">{ordem.garantia}</p>
              </div>
            )}
            {ordem.assinaturaTecnico && (
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Técnico</p>
                <p className="mt-1 text-sm text-green-600">✓ Assinado</p>
              </div>
            )}
            {ordem.assinaturaCliente && (
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Cliente</p>
                <p className="mt-1 text-sm text-green-600">✓ Assinado</p>
              </div>
            )}
          </div>

          {/* Histórico */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Histórico</p>
            <div className="mt-2 flow-root">
              <ul className="-mb-8">
                {ordem.historico.map((evento, index) => (
                  <li key={evento.id}>
                    <div className="relative pb-8">
                      {index < ordem.historico.length - 1 && (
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
              {ordem.status === 'pendente' && (
                <button
                  onClick={() => onStatusChange(ordem.id, 'em_andamento')}
                  className="rounded-lg bg-blue-500 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-600"
                >
                  <PlayIcon className="mr-1 inline h-4 w-4" />
                  Iniciar Serviço
                </button>
              )}
              {ordem.status === 'em_andamento' && (
                <>
                  <button
                    onClick={() => onStatusChange(ordem.id, 'pausada')}
                    className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-600"
                  >
                    <PauseIcon className="mr-1 inline h-4 w-4" />
                    Pausar
                  </button>
                  <button
                    onClick={() => onStatusChange(ordem.id, 'concluida')}
                    className="rounded-lg bg-green-500 px-4 py-2 text-sm font-semibold text-white hover:bg-green-600"
                  >
                    <CheckCircleIcon className="mr-1 inline h-4 w-4" />
                    Concluir
                  </button>
                </>
              )}
              {ordem.status === 'pausada' && (
                <button
                  onClick={() => onStatusChange(ordem.id, 'em_andamento')}
                  className="rounded-lg bg-blue-500 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-600"
                >
                  <PlayIcon className="mr-1 inline h-4 w-4" />
                  Retomar
                </button>
              )}
              {ordem.status === 'concluida' && (
                <button
                  onClick={() => {/* Gerar Relatório */}}
                  className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
                >
                  <DocumentTextIcon className="mr-1 inline h-4 w-4" />
                  Gerar Relatório
                </button>
              )}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => window.print()}
                className="rounded-lg border border-line px-4 py-2 text-sm font-semibold text-ink hover:bg-brand-50"
              >
                <PrinterIcon className="mr-1 inline h-4 w-4" />
                Imprimir
              </button>
              <button
                onClick={() => {
                  onEdit(ordem)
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
export default function OrdensServicoPage() {
  const [ordens, setOrdens] = useState<OrdemServico[]>(ORDENS_MOCK)
  const [filtros, setFiltros] = useState<FiltrosOS>({
    status: [],
    tecnico: [],
    cliente: [],
    servico: [],
    prioridade: [],
    busca: ''
  })
  const [filtrosAbertos, setFiltrosAbertos] = useState(false)
  const [modalAberto, setModalAberto] = useState(false)
  const [ordemSelecionada, setOrdemSelecionada] = useState<OrdemServico | undefined>()
  const [detalhesOrdem, setDetalhesOrdem] = useState<OrdemServico | null>(null)
  const [ordenacao, setOrdenacao] = useState<{ campo: keyof OrdemServico; direcao: 'asc' | 'desc' }>({
    campo: 'dataCriacao',
    direcao: 'desc'
  })

  // Orçamentos disponíveis para criar OS
  const orcamentosDisponiveis = useMemo(() => {
    const ordensUsadas = new Set(ordens.map(o => o.orcamentoId))
    return [
      { id: 'orc-0001', codigo: 'UONDO-ORC-0001/2026', cliente: 'Escritório Central', servico: 'UONDO Network', valor: 150000 },
      { id: 'orc-0002', codigo: 'UONDO-ORC-0002/2026', cliente: 'Clínica Esperança', servico: 'UONDO Fix', valor: 75000 },
      { id: 'orc-0003', codigo: 'UONDO-ORC-0003/2026', cliente: 'Colégio Futuro', servico: 'UONDO Care', valor: 120000 },
    ].filter(o => !ordensUsadas.has(o.id))
  }, [ordens])

  // Filtragem e ordenação
  const ordensFiltradas = useMemo(() => {
    let resultado = [...ordens]

    // Busca
    if (filtros.busca) {
      const busca = filtros.busca.toLowerCase()
      resultado = resultado.filter(o =>
        o.codigo.toLowerCase().includes(busca) ||
        o.cliente.toLowerCase().includes(busca) ||
        o.chamadoCodigo.toLowerCase().includes(busca) ||
        o.tecnicoResponsavel.toLowerCase().includes(busca)
      )
    }

    // Filtros
    if (filtros.status.length > 0) {
      resultado = resultado.filter(o => filtros.status.includes(o.status))
    }
    if (filtros.tecnico.length > 0) {
      resultado = resultado.filter(o => filtros.tecnico.includes(o.tecnicoResponsavel))
    }
    if (filtros.cliente.length > 0) {
      resultado = resultado.filter(o => filtros.cliente.includes(o.cliente))
    }
    if (filtros.servico.length > 0) {
      resultado = resultado.filter(o => filtros.servico.includes(o.servico))
    }
    if (filtros.prioridade.length > 0) {
      resultado = resultado.filter(o => filtros.prioridade.includes(o.prioridade))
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
  }, [ordens, filtros, ordenacao])

  // Estatísticas
  const stats = useMemo(() => {
    const total = ordens.length
    const pendentes = ordens.filter(o => o.status === 'pendente').length
    const emAndamento = ordens.filter(o => o.status === 'em_andamento').length
    const concluidas = ordens.filter(o => o.status === 'concluida').length
    const pausadas = ordens.filter(o => o.status === 'pausada').length

    return { total, pendentes, emAndamento, concluidas, pausadas }
  }, [ordens])

  // Handlers
  const handleSaveOrdem = (data: Partial<OrdemServico>) => {
    if (ordemSelecionada) {
      // Editar
      setOrdens(ordens.map(o =>
        o.id === ordemSelecionada.id
          ? { ...o, ...data }
          : o
      ))
    } else {
      // Criar nova
      const orcamento = orcamentosDisponiveis.find(o => o.id === data.orcamentoId)
      const novaOrdem: OrdemServico = {
        id: `os-${String(ordens.length + 1).padStart(4, '0')}`,
        codigo: `UONDO-OS-${String(ordens.length + 1).padStart(4, '0')}/2026`,
        orcamentoId: data.orcamentoId || '',
        orcamentoCodigo: orcamento?.codigo || '',
        chamadoId: `ch-${String(ordens.length + 1).padStart(4, '0')}`,
        chamadoCodigo: `UONDO-CH-${String(ordens.length + 1).padStart(4, '0')}/2026`,
        cliente: data.cliente || '',
        clienteId: `cli-${Date.now()}`,
        tecnicoResponsavel: data.tecnicoResponsavel || '',
        tecnicoId: `tec-${Date.now()}`,
        equipe: data.equipe || [],
        status: 'pendente',
        prioridade: data.prioridade || 'Média',
        servico: data.servico || '',
        descricao: data.descricao || '',
        dataCriacao: new Date().toISOString(),
        dataPrevisaoConclusao: data.dataPrevisaoConclusao || new Date().toISOString(),
        tempoEstimado: data.tempoEstimado || 4,
        equipamentos: data.equipamentos || [],
        tarefas: data.tarefas || [],
        anexos: [],
        observacoes: data.observacoes || '',
        historico: [{
          id: `hist-${Date.now()}`,
          data: new Date().toISOString(),
          acao: 'Criação',
          usuario: 'Sistema',
          descricao: 'Ordem de serviço criada'
        }],
        valorTotal: orcamento?.valor || 0,
        moeda: 'AOA',
        garantia: data.garantia || '30 dias',
        instrucoesEspeciais: data.instrucoesEspeciais
      }
      setOrdens([novaOrdem, ...ordens])
    }
    setModalAberto(false)
    setOrdemSelecionada(undefined)
  }

  const handleDeleteOrdem = (id: string) => {
    if (confirm('Tem certeza que deseja excluir esta ordem de serviço?')) {
      setOrdens(ordens.filter(o => o.id !== id))
    }
  }

  const handleEditOrdem = (ordem: OrdemServico) => {
    setOrdemSelecionada(ordem)
    setModalAberto(true)
  }

  const handleStatusChange = (id: string, novoStatus: string) => {
    setOrdens(ordens.map(o => {
      if (o.id === id) {
        const historicoNovo: HistoricoOS = {
          id: `hist-${Date.now()}`,
          data: new Date().toISOString(),
          acao: `Status alterado para ${novoStatus}`,
          usuario: 'Sistema',
          descricao: `Ordem de serviço ${novoStatus === 'concluida' ? 'concluída' : novoStatus === 'cancelada' ? 'cancelada' : 'atualizada'}`,
          dadosAnteriores: { status: o.status },
          dadosNovos: { status: novoStatus }
        }
        return {
          ...o,
          status: novoStatus as any,
          dataInicio: novoStatus === 'em_andamento' && !o.dataInicio ? new Date().toISOString() : o.dataInicio,
          dataConclusao: novoStatus === 'concluida' ? new Date().toISOString() : o.dataConclusao,
          historico: [...o.historico, historicoNovo]
        }
      }
      return o
    }))
  }

  // Opções para filtros
  const opcoesStatus = Array.from(new Set(ordens.map(o => o.status)))
  const opcoesTecnicos = Array.from(new Set(ordens.map(o => o.tecnicoResponsavel)))
  const opcoesClientes = Array.from(new Set(ordens.map(o => o.cliente)))
  const opcoesServicos = Array.from(new Set(ordens.map(o => o.servico)))
  const opcoesPrioridades = Array.from(new Set(ordens.map(o => o.prioridade)))

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink">
            Ordens de Serviço
          </h1>
          <p className="mt-1 text-muted">
            Gestão da execução de serviços técnicos
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              setOrdemSelecionada(undefined)
              setModalAberto(true)
            }}
            className="flex items-center gap-2 rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-white shadow-lift transition-all hover:bg-brand-700"
          >
            <PlusIcon className="h-5 w-5" />
            Nova Ordem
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
          <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Pendentes</p>
          <strong className="mt-1 block text-2xl text-gray-600">{stats.pendentes}</strong>
        </div>
        <div className="rounded-lg border border-line bg-white/75 p-4 shadow-soft">
          <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Em Andamento</p>
          <strong className="mt-1 block text-2xl text-blue-600">{stats.emAndamento}</strong>
        </div>
        <div className="rounded-lg border border-line bg-white/75 p-4 shadow-soft">
          <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Pausadas</p>
          <strong className="mt-1 block text-2xl text-amber-600">{stats.pausadas}</strong>
        </div>
        <div className="rounded-lg border border-line bg-white/75 p-4 shadow-soft">
          <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Concluídas</p>
          <strong className="mt-1 block text-2xl text-green-600">{stats.concluidas}</strong>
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
            className="mt-4 grid gap-4 border-t border-line pt-4 sm:grid-cols-2 lg:grid-cols-5"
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
                    <StatusOSBadge status={status} />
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
              <label className="block text-xs font-bold uppercase tracking-[0.10em] text-muted">Serviço</label>
              <div className="mt-2 space-y-1 max-h-32 overflow-y-auto">
                {opcoesServicos.map(servico => (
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
              <label className="block text-xs font-bold uppercase tracking-[0.10em] text-muted">Prioridade</label>
              <div className="mt-2 space-y-1 max-h-32 overflow-y-auto">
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
                    <PrioridadeBadge prioridade={prioridade} />
                  </label>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Tabela de Ordens */}
      <div className="overflow-hidden rounded-lg border border-line bg-white/75 shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-brand-50/70">
                {[
                  { campo: 'codigo', label: 'Ordem' },
                  { campo: 'cliente', label: 'Cliente' },
                  { campo: 'servico', label: 'Serviço' },
                  { campo: 'tecnicoResponsavel', label: 'Técnico' },
                  { campo: 'status', label: 'Status' },
                  { campo: 'prioridade', label: 'Prioridade' },
                  { campo: 'dataPrevisaoConclusao', label: 'Previsão' },
                  { campo: 'valorTotal', label: 'Valor' },
                  { campo: 'acoes', label: 'Ações' },
                ].map(({ campo, label }) => (
                  <th
                    key={campo}
                    onClick={() => {
                      if (campo !== 'acoes') {
                        setOrdenacao({
                          campo: campo as keyof OrdemServico,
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
              {ordensFiltradas.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-4 py-8 text-center text-muted">
                    Nenhuma ordem de serviço encontrada
                  </td>
                </tr>
              ) : (
                ordensFiltradas.map((ordem, index) => {
                  const tarefasConcluidas = ordem.tarefas.filter(t => t.concluida).length
                  const progresso = ordem.tarefas.length > 0 ? (tarefasConcluidas / ordem.tarefas.length) * 100 : 0
                  
                  return (
                    <motion.tr
                      key={ordem.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.03 }}
                      whileHover={{ backgroundColor: 'rgba(111, 131, 115, 0.04)' }}
                      className="transition-colors cursor-pointer"
                      onClick={() => setDetalhesOrdem(ordem)}
                    >
                      <td className="px-4 py-3">
                        <p className="text-xs font-medium text-ink">{ordem.codigo}</p>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <BuildingOfficeIcon className="h-4 w-4 text-muted" />
                          <span className="text-sm text-ink">{ordem.cliente}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-sm text-muted">{ordem.servico}</p>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <UserIcon className="h-4 w-4 text-muted" />
                          <span className="text-sm text-ink">{ordem.tecnicoResponsavel}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <StatusOSBadge status={ordem.status} />
                      </td>
                      <td className="px-4 py-3">
                        <PrioridadeBadge prioridade={ordem.prioridade} />
                      </td>
                      <td className="px-4 py-3">
                        <div>
                          <p className={`text-sm ${new Date(ordem.dataPrevisaoConclusao) < new Date() && ordem.status !== 'concluida' ? 'text-red-600' : 'text-muted'}`}>
                            {new Date(ordem.dataPrevisaoConclusao).toLocaleDateString('pt-PT')}
                          </p>
                          {ordem.tarefas.length > 0 && (
                            <ProgressBar concluidas={tarefasConcluidas} total={ordem.tarefas.length} />
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-sm font-semibold text-brand-700">
                          {new Intl.NumberFormat('pt-AO', {
                            style: 'currency',
                            currency: ordem.moeda,
                            minimumFractionDigits: 0,
                            maximumFractionDigits: 0
                          }).format(ordem.valorTotal)}
                        </p>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              setDetalhesOrdem(ordem)
                            }}
                            className="rounded-full p-1.5 text-muted hover:bg-brand-50 hover:text-ink"
                            title="Visualizar"
                          >
                            <EyeIcon className="h-4 w-4" />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              handleEditOrdem(ordem)
                            }}
                            className="rounded-full p-1.5 text-muted hover:bg-brand-50 hover:text-ink"
                            title="Editar"
                          >
                            <PencilIcon className="h-4 w-4" />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              if (confirm('Tem certeza que deseja excluir esta ordem?')) {
                                handleDeleteOrdem(ordem.id)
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
                  )
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Rodapé */}
        <div className="flex items-center justify-between border-t border-line px-4 py-3">
          <p className="text-sm text-muted">
            Mostrando {ordensFiltradas.length} de {ordens.length} ordens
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

      {/* Modais */}
      <ModalOrdemServico
        isOpen={modalAberto}
        onClose={() => {
          setModalAberto(false)
          setOrdemSelecionada(undefined)
        }}
        ordem={ordemSelecionada}
        onSave={handleSaveOrdem}
        orcamentosDisponiveis={orcamentosDisponiveis}
      />

      <DetalhesOrdemModal
        ordem={detalhesOrdem}
        onClose={() => setDetalhesOrdem(null)}
        onEdit={handleEditOrdem}
        onDelete={handleDeleteOrdem}
        onStatusChange={handleStatusChange}
      />
    </div>
  )
}