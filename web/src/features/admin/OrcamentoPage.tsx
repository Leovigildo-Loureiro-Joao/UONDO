// OrcamentosPage.tsx - Tela completa de gestão de orçamentos
import { motion } from 'motion/react'
import { useState, useEffect, useMemo } from 'react'
import {
  PlusIcon, MagnifyingGlassIcon, FunnelIcon,
  XMarkIcon, ChevronDownIcon, ChevronUpIcon,
  CurrencyDollarIcon, DocumentTextIcon,
  CheckCircleIcon, ExclamationTriangleIcon,
  PencilIcon, TrashIcon, EyeIcon,
  CalendarIcon, PaperClipIcon, EnvelopeIcon,
  PrinterIcon, ArrowPathIcon, ClockIcon,
  UserIcon, BuildingOfficeIcon, ReceiptPercentIcon,
  TruckIcon, CheckBadgeIcon, XCircleIcon,
  ArrowUpTrayIcon, ArrowDownTrayIcon
} from '@heroicons/react/24/outline'

// ==================== TIPOS ====================
interface ItemOrcamento {
  id: string
  descricao: string
  quantidade: number
  valorUnitario: number
  valorTotal: number
  tipo: 'servico' | 'material' | 'deslocamento' | 'outro'
}

interface Orcamento {
  id: string
  codigo: string
  chamadoId: string
  chamadoCodigo: string
  cliente: string
  clienteId: string
  tecnico: string
  tecnicoId: string
  itens: ItemOrcamento[]
  subtotal: number
  desconto: number
  descontoPercentual: number
  valorTotal: number
  moeda: string
  status: 'rascunho' | 'enviado' | 'em_analise' | 'aprovado' | 'rejeitado' | 'expirado'
  dataCriacao: string
  dataEnvio?: string
  dataAprovacao?: string
  dataValidade: string
  observacoes: string
  condicoesPagamento: string
  prazoEntrega: string
  anexos: string[]
  historico: HistoricoOrcamento[]
  aprovadoPor?: string
  rejeitadoPor?: string
  motivoRejeicao?: string
}

interface HistoricoOrcamento {
  id: string
  data: string
  acao: string
  usuario: string
  descricao: string
  dadosAnteriores?: any
  dadosNovos?: any
}

interface FiltrosOrcamento {
  status: string[]
  cliente: string[]
  tecnico: string[]
  dataInicio?: string
  dataFim?: string
  valorMin?: number
  valorMax?: number
  busca: string
}

// ==================== DADOS MOCK ====================
const GERAR_ORCAMENTOS_MOCK = (): Orcamento[] => {
  const clientes = [
    { id: 'cli1', nome: 'Escritório Central' },
    { id: 'cli2', nome: 'Clínica Esperança' },
    { id: 'cli3', nome: 'Colégio Futuro' },
    { id: 'cli4', nome: 'Loja Tech Center' },
    { id: 'cli5', nome: 'Escola Primária' },
  ]
  const tecnicos = ['Carlos', 'Ana', 'Pedro', 'João', 'Maria']
  const statuses = ['rascunho', 'enviado', 'em_analise', 'aprovado', 'rejeitado', 'expirado']
  const tiposItem = ['servico', 'material', 'deslocamento', 'outro']
  const descricoesItem = [
    'Mão de obra técnica',
    'Diagnóstico completo',
    'Instalação de equipamento',
    'Configuração de rede',
    'Substituição de peça',
    'Deslocamento técnico',
    'Testes de validação',
    'Relatório técnico',
    'Garantia estendida',
    'Suporte remoto'
  ]

  const orcamentos: Orcamento[] = []
  const hoje = new Date()

  for (let i = 0; i < 25; i++) {
    const data = new Date(hoje)
    data.setDate(data.getDate() - Math.floor(Math.random() * 30))
    
    const cliente = clientes[Math.floor(Math.random() * clientes.length)]
    const tecnico = tecnicos[Math.floor(Math.random() * tecnicos.length)]
    const status = statuses[Math.floor(Math.random() * statuses.length)]
    
    // Gerar itens
    const numItens = Math.floor(Math.random() * 4) + 2
    const itens: ItemOrcamento[] = []
    let subtotal = 0
    
    for (let j = 0; j < numItens; j++) {
      const quantidade = Math.floor(Math.random() * 3) + 1
      const valorUnitario = Math.floor(Math.random() * 100000) + 10000
      const valorTotal = quantidade * valorUnitario
      subtotal += valorTotal
      
      itens.push({
        id: `item-${i}-${j}`,
        descricao: descricoesItem[Math.floor(Math.random() * descricoesItem.length)],
        quantidade,
        valorUnitario,
        valorTotal,
        tipo: tiposItem[Math.floor(Math.random() * tiposItem.length)] as any
      })
    }
    
    // Desconto
    const descontoPercentual = Math.random() > 0.6 ? Math.floor(Math.random() * 15) + 5 : 0
    const desconto = (subtotal * descontoPercentual) / 100
    const valorTotal = subtotal - desconto
    
    // Data de validade (30 dias após criação)
    const dataValidade = new Date(data)
    dataValidade.setDate(dataValidade.getDate() + 30)
    
    // Histórico
    const historico: HistoricoOrcamento[] = [
      {
        id: `hist-${i}-1`,
        data: data.toISOString(),
        acao: 'Criação',
        usuario: 'Sistema',
        descricao: 'Orçamento criado'
      }
    ]
    
    if (status === 'enviado' || status === 'em_analise' || status === 'aprovado' || status === 'rejeitado') {
      const dataEnvio = new Date(data)
      dataEnvio.setDate(dataEnvio.getDate() + 1)
      historico.push({
        id: `hist-${i}-2`,
        data: dataEnvio.toISOString(),
        acao: 'Envio',
        usuario: tecnico,
        descricao: 'Orçamento enviado ao cliente'
      })
    }
    
    if (status === 'em_analise' || status === 'aprovado' || status === 'rejeitado') {
      const dataAnalise = new Date(data)
      dataAnalise.setDate(dataAnalise.getDate() + 3)
      historico.push({
        id: `hist-${i}-3`,
        data: dataAnalise.toISOString(),
        acao: 'Em Análise',
        usuario: cliente.nome,
        descricao: 'Cliente está analisando o orçamento'
      })
    }
    
    if (status === 'aprovado') {
      const dataAprovacao = new Date(data)
      dataAprovacao.setDate(dataAprovacao.getDate() + 5)
      historico.push({
        id: `hist-${i}-4`,
        data: dataAprovacao.toISOString(),
        acao: 'Aprovação',
        usuario: cliente.nome,
        descricao: 'Orçamento aprovado pelo cliente'
      })
    }
    
    if (status === 'rejeitado') {
      const dataRejeicao = new Date(data)
      dataRejeicao.setDate(dataRejeicao.getDate() + 4)
      historico.push({
        id: `hist-${i}-4`,
        data: dataRejeicao.toISOString(),
        acao: 'Rejeição',
        usuario: cliente.nome,
        descricao: 'Orçamento rejeitado: Valor muito alto'
      })
    }

    orcamentos.push({
      id: `orc-${String(i + 1).padStart(4, '0')}`,
      codigo: `UONDO-ORC-${String(i + 1).padStart(4, '0')}/2026`,
      chamadoId: `ch-${String(i + 1).padStart(4, '0')}`,
      chamadoCodigo: `UONDO-CH-${String(i + 1).padStart(4, '0')}/2026`,
      cliente: cliente.nome,
      clienteId: cliente.id,
      tecnico,
      tecnicoId: `tec-${i + 1}`,
      itens,
      subtotal,
      desconto,
      descontoPercentual,
      valorTotal,
      moeda: 'AOA',
      status: status as any,
      dataCriacao: data.toISOString(),
      dataEnvio: status !== 'rascunho' ? new Date(data.getTime() + 86400000).toISOString() : undefined,
      dataAprovacao: status === 'aprovado' ? new Date(data.getTime() + 86400000 * 5).toISOString() : undefined,
      dataValidade: dataValidade.toISOString(),
      observacoes: `Orçamento para serviço de ${Math.random() > 0.5 ? 'manutenção' : 'instalação'} conforme solicitado.`,
      condicoesPagamento: Math.random() > 0.5 ? 'Pagamento à vista com 5% de desconto' : 'Pagamento em 2x sem juros',
      prazoEntrega: '3 dias úteis após aprovação',
      anexos: Math.random() > 0.7 ? ['documentacao.pdf', 'especificacoes.pdf'] : [],
      historico,
      aprovadoPor: status === 'aprovado' ? cliente.nome : undefined,
      rejeitadoPor: status === 'rejeitado' ? cliente.nome : undefined,
      motivoRejeicao: status === 'rejeitado' ? 'Valor acima do orçamento disponível' : undefined
    })
  }

  return orcamentos
}

const ORCAMENTOS_MOCK = GERAR_ORCAMENTOS_MOCK()

// ==================== COMPONENTES ====================

// Badge de Status — cores iguais aos seeds (status_orcamentos.data.ts):
// rascunho=slate, enviado=blue, aprovado=green,
// rejeitado=red, cancelado=gray, expirado=amber
const StatusOrcamentoBadge = ({ status }: { status: string }) => {
  const configs = {
    rascunho: { label: 'Rascunho', cor: 'bg-slate-500/15 text-slate-800 ring-slate-500/20', icone: <DocumentTextIcon className="mr-1 h-3 w-3" /> },
    enviado: { label: 'Enviado', cor: 'bg-blue-500/15 text-blue-800 ring-blue-500/20', icone: <EnvelopeIcon className="mr-1 h-3 w-3" /> },
    em_analise: { label: 'Em Análise', cor: 'bg-amber-500/15 text-amber-800 ring-amber-500/20', icone: <ClockIcon className="mr-1 h-3 w-3" /> },
    aprovado: { label: 'Aprovado', cor: 'bg-green-500/15 text-green-800 ring-green-500/20', icone: <CheckBadgeIcon className="mr-1 h-3 w-3" /> },
    rejeitado: { label: 'Rejeitado', cor: 'bg-red-500/15 text-red-800 ring-red-500/20', icone: <XCircleIcon className="mr-1 h-3 w-3" /> },
    cancelado: { label: 'Cancelado', cor: 'bg-gray-500/15 text-gray-800 ring-gray-500/20', icone: <XCircleIcon className="mr-1 h-3 w-3" /> },
    expirado: { label: 'Expirado', cor: 'bg-amber-500/15 text-amber-800 ring-amber-500/20', icone: <ExclamationTriangleIcon className="mr-1 h-3 w-3" /> }
  }

  const config = configs[status as keyof typeof configs] || configs.rascunho

  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ${config.cor}`}>
      {config.icone}
      {config.label}
    </span>
  )
}

// Formatação de moeda
const formatMoeda = (valor: number, moeda: string = 'AOA') => {
  return new Intl.NumberFormat('pt-AO', {
    style: 'currency',
    currency: moeda === 'AOA' ? 'AOA' : 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(valor)
}

// Modal de Criação/Edição de Orçamento
const ModalOrcamento = ({
  isOpen,
  onClose,
  orcamento,
  onSave,
  chamadosDisponiveis
}: {
  isOpen: boolean
  onClose: () => void
  orcamento?: Orcamento
  onSave: (data: Partial<Orcamento>) => void
  chamadosDisponiveis: { id: string; codigo: string; cliente: string; servico: string }[]
}) => {
  const [formData, setFormData] = useState<Partial<Orcamento>>({
    chamadoId: '',
    cliente: '',
    tecnico: '',
    itens: [],
    desconto: 0,
    descontoPercentual: 0,
    valorTotal: 0,
    moeda: 'AOA',
    status: 'rascunho',
    observacoes: '',
    condicoesPagamento: '',
    prazoEntrega: '',
    dataValidade: ''
  })

  const [novoItem, setNovoItem] = useState<Partial<ItemOrcamento>>({
    descricao: '',
    quantidade: 1,
    valorUnitario: 0,
    tipo: 'servico'
  })

  useEffect(() => {
    if (orcamento) {
      setFormData(orcamento)
    } else {
      const dataValidade = new Date()
      dataValidade.setDate(dataValidade.getDate() + 30)
      setFormData({
        chamadoId: '',
        cliente: '',
        tecnico: '',
        itens: [],
        desconto: 0,
        descontoPercentual: 0,
        valorTotal: 0,
        moeda: 'AOA',
        status: 'rascunho',
        observacoes: '',
        condicoesPagamento: '',
        prazoEntrega: '',
        dataValidade: dataValidade.toISOString().split('T')[0]
      })
    }
  }, [orcamento])

  if (!isOpen) return null

  const calcularTotais = (itens: ItemOrcamento[], descontoPercentual: number) => {
    const subtotal = itens.reduce((acc, item) => acc + item.valorTotal, 0)
    const desconto = (subtotal * descontoPercentual) / 100
    const valorTotal = subtotal - desconto
    return { subtotal, desconto, valorTotal }
  }

  const handleAddItem = () => {
    if (novoItem.descricao && novoItem.quantidade && novoItem.valorUnitario) {
      const item: ItemOrcamento = {
        id: `item-${Date.now()}`,
        descricao: novoItem.descricao,
        quantidade: novoItem.quantidade,
        valorUnitario: novoItem.valorUnitario,
        valorTotal: novoItem.quantidade * novoItem.valorUnitario,
        tipo: novoItem.tipo as any
      }
      const novosItens = [...(formData.itens || []), item]
      const { subtotal, desconto, valorTotal } = calcularTotais(
        novosItens,
        formData.descontoPercentual || 0
      )
      setFormData({
        ...formData,
        itens: novosItens,
        subtotal,
        desconto,
        valorTotal
      })
      setNovoItem({
        descricao: '',
        quantidade: 1,
        valorUnitario: 0,
        tipo: 'servico'
      })
    }
  }

  const handleRemoveItem = (index: number) => {
    const novosItens = (formData.itens || []).filter((_, i) => i !== index)
    const { subtotal, desconto, valorTotal } = calcularTotais(
      novosItens,
      formData.descontoPercentual || 0
    )
    setFormData({
      ...formData,
      itens: novosItens,
      subtotal,
      desconto,
      valorTotal
    })
  }

  const handleDescontoChange = (percentual: number) => {
    const { subtotal, desconto, valorTotal } = calcularTotais(
      formData.itens || [],
      percentual
    )
    setFormData({
      ...formData,
      descontoPercentual: percentual,
      desconto,
      valorTotal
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
            {orcamento ? 'Editar Orçamento' : 'Novo Orçamento'}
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
              <label className="block text-sm font-semibold text-ink">Chamado *</label>
              <select
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                value={formData.chamadoId}
                onChange={(e) => {
                  const chamado = chamadosDisponiveis.find(c => c.id === e.target.value)
                  setFormData({
                    ...formData,
                    chamadoId: e.target.value,
                    cliente: chamado?.cliente || '',
                    tecnico: ''
                  })
                }}
                required
                disabled={!!orcamento}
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
              <label className="block text-sm font-semibold text-ink">Cliente</label>
              <input
                type="text"
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm bg-gray-50"
                value={formData.cliente || ''}
                disabled
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-ink">Moeda</label>
              <select
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                value={formData.moeda}
                onChange={(e) => setFormData({ ...formData, moeda: e.target.value })}
              >
                <option value="AOA">AOA - Kwanza</option>
                <option value="USD">USD - Dólar</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-ink">Data Validade</label>
              <input
                type="date"
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                value={formData.dataValidade?.split('T')[0] || ''}
                onChange={(e) => setFormData({ ...formData, dataValidade: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-ink">Status</label>
              <select
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
              >
                <option value="rascunho">Rascunho</option>
                <option value="enviado">Enviado</option>
                <option value="em_analise">Em Análise</option>
                <option value="aprovado">Aprovado</option>
                <option value="rejeitado">Rejeitado</option>
              </select>
            </div>
          </div>

          {/* Itens do Orçamento */}
          <div className="border-t border-line pt-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-ink">Itens do Serviço</h3>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted">
                  Subtotal: {formatMoeda(formData.subtotal || 0, formData.moeda)}
                </span>
              </div>
            </div>

            {/* Lista de Itens */}
            <div className="mt-2 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-line">
                    <th className="px-2 py-2 text-left text-xs font-bold uppercase tracking-[0.05em] text-muted">Descrição</th>
                    <th className="px-2 py-2 text-left text-xs font-bold uppercase tracking-[0.05em] text-muted">Tipo</th>
                    <th className="px-2 py-2 text-right text-xs font-bold uppercase tracking-[0.05em] text-muted">Qtd</th>
                    <th className="px-2 py-2 text-right text-xs font-bold uppercase tracking-[0.05em] text-muted">Valor Unit.</th>
                    <th className="px-2 py-2 text-right text-xs font-bold uppercase tracking-[0.05em] text-muted">Total</th>
                    <th className="px-2 py-2 text-center text-xs font-bold uppercase tracking-[0.05em] text-muted">Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {(formData.itens || []).map((item, index) => (
                    <tr key={item.id} className="border-b border-line">
                      <td className="px-2 py-2 text-sm text-ink">{item.descricao}</td>
                      <td className="px-2 py-2 text-sm text-muted capitalize">{item.tipo}</td>
                      <td className="px-2 py-2 text-right text-sm text-ink">{item.quantidade}</td>
                      <td className="px-2 py-2 text-right text-sm text-ink">{formatMoeda(item.valorUnitario, formData.moeda)}</td>
                      <td className="px-2 py-2 text-right text-sm font-semibold text-ink">{formatMoeda(item.valorTotal, formData.moeda)}</td>
                      <td className="px-2 py-2 text-center">
                        <button
                          type="button"
                          onClick={() => handleRemoveItem(index)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <XMarkIcon className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {(formData.itens || []).length === 0 && (
                    <tr>
                      <td colSpan={6} className="px-2 py-4 text-center text-muted">
                        Nenhum item adicionado
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Adicionar Item */}
            <div className="mt-3 grid gap-2 sm:grid-cols-5">
              <div className="sm:col-span-2">
                <input
                  type="text"
                  className="w-full rounded-lg border border-line px-3 py-1.5 text-sm focus:border-brand-500 focus:outline-none"
                  placeholder="Descrição do item..."
                  value={novoItem.descricao}
                  onChange={(e) => setNovoItem({ ...novoItem, descricao: e.target.value })}
                />
              </div>
              <div>
                <select
                  className="w-full rounded-lg border border-line px-3 py-1.5 text-sm focus:border-brand-500 focus:outline-none"
                  value={novoItem.tipo}
                  onChange={(e) => setNovoItem({ ...novoItem, tipo: e.target.value as any })}
                >
                  <option value="servico">Serviço</option>
                  <option value="material">Material</option>
                  <option value="deslocamento">Deslocamento</option>
                  <option value="outro">Outro</option>
                </select>
              </div>
              <div>
                <input
                  type="number"
                  className="w-full rounded-lg border border-line px-3 py-1.5 text-sm focus:border-brand-500 focus:outline-none"
                  placeholder="Qtd"
                  value={novoItem.quantidade}
                  onChange={(e) => setNovoItem({ ...novoItem, quantidade: parseInt(e.target.value) || 0 })}
                  min="1"
                />
              </div>
              <div>
                <input
                  type="number"
                  className="w-full rounded-lg border border-line px-3 py-1.5 text-sm focus:border-brand-500 focus:outline-none"
                  placeholder="Valor unit."
                  value={novoItem.valorUnitario}
                  onChange={(e) => setNovoItem({ ...novoItem, valorUnitario: parseInt(e.target.value) || 0 })}
                  min="0"
                />
              </div>
              <div>
                <button
                  type="button"
                  onClick={handleAddItem}
                  className="w-full rounded-lg bg-brand-500 px-3 py-1.5 text-sm font-semibold text-white hover:bg-brand-700"
                >
                  Adicionar
                </button>
              </div>
            </div>

            {/* Totais e Descontos */}
            <div className="mt-4 flex flex-col items-end gap-2 border-t border-line pt-4">
              <div className="flex items-center gap-4">
                <label className="text-sm font-semibold text-ink">Desconto:</label>
                <input
                  type="number"
                  className="w-20 rounded-lg border border-line px-2 py-1 text-sm focus:border-brand-500 focus:outline-none"
                  value={formData.descontoPercentual || 0}
                  onChange={(e) => handleDescontoChange(parseFloat(e.target.value) || 0)}
                  min="0"
                  max="100"
                />
                <span className="text-sm text-muted">%</span>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted">
                  Subtotal: {formatMoeda(formData.subtotal || 0, formData.moeda)}
                </p>
                <p className="text-sm text-muted">
                  Desconto: {formatMoeda(formData.desconto || 0, formData.moeda)}
                </p>
                <p className="text-xl font-bold text-ink">
                  Total: {formatMoeda(formData.valorTotal || 0, formData.moeda)}
                </p>
              </div>
            </div>
          </div>

          {/* Observações e Condições */}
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
              <label className="block text-sm font-semibold text-ink">Condições de Pagamento</label>
              <input
                type="text"
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                value={formData.condicoesPagamento || ''}
                onChange={(e) => setFormData({ ...formData, condicoesPagamento: e.target.value })}
                placeholder="Ex: À vista com 5% de desconto"
              />
              <label className="mt-2 block text-sm font-semibold text-ink">Prazo de Entrega</label>
              <input
                type="text"
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                value={formData.prazoEntrega || ''}
                onChange={(e) => setFormData({ ...formData, prazoEntrega: e.target.value })}
                placeholder="Ex: 3 dias úteis"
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
              {orcamento ? 'Salvar Alterações' : 'Criar Orçamento'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}

// Modal de Detalhes do Orçamento
const DetalhesOrcamentoModal = ({
  orcamento,
  onClose,
  onEdit,
  onDelete,
  onStatusChange
}: {
  orcamento: Orcamento | null
  onClose: () => void
  onEdit: (orcamento: Orcamento) => void
  onDelete: (id: string) => void
  onStatusChange: (id: string, status: string) => void
}) => {
  if (!orcamento) return null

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
            <div className="flex items-center gap-3">
              <h2 className="font-display text-xl font-bold text-ink">
                {orcamento.codigo}
              </h2>
              <StatusOrcamentoBadge status={orcamento.status} />
            </div>
            <p className="text-sm text-muted">{orcamento.cliente}</p>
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
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Chamado</p>
              <p className="mt-1 text-sm text-ink">{orcamento.chamadoCodigo}</p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Técnico</p>
              <p className="mt-1 text-sm text-ink">{orcamento.tecnico}</p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Data Criação</p>
              <p className="mt-1 text-sm text-ink">
                {new Date(orcamento.dataCriacao).toLocaleDateString('pt-PT')}
              </p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Validade</p>
              <p className="mt-1 text-sm text-ink">
                {new Date(orcamento.dataValidade).toLocaleDateString('pt-PT')}
              </p>
            </div>
          </div>

          {/* Itens */}
          <div>
            <h3 className="text-sm font-semibold text-ink">Itens do Orçamento</h3>
            <div className="mt-2 overflow-x-auto rounded-lg border border-line">
              <table className="w-full text-sm">
                <thead className="bg-brand-50">
                  <tr>
                    <th className="px-4 py-2 text-left text-xs font-bold uppercase tracking-[0.05em] text-muted">Descrição</th>
                    <th className="px-4 py-2 text-left text-xs font-bold uppercase tracking-[0.05em] text-muted">Tipo</th>
                    <th className="px-4 py-2 text-right text-xs font-bold uppercase tracking-[0.05em] text-muted">Qtd</th>
                    <th className="px-4 py-2 text-right text-xs font-bold uppercase tracking-[0.05em] text-muted">Valor Unit.</th>
                    <th className="px-4 py-2 text-right text-xs font-bold uppercase tracking-[0.05em] text-muted">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {orcamento.itens.map((item) => (
                    <tr key={item.id} className="border-t border-line">
                      <td className="px-4 py-2 text-sm text-ink">{item.descricao}</td>
                      <td className="px-4 py-2 text-sm text-muted capitalize">{item.tipo}</td>
                      <td className="px-4 py-2 text-right text-sm text-ink">{item.quantidade}</td>
                      <td className="px-4 py-2 text-right text-sm text-ink">{formatMoeda(item.valorUnitario, orcamento.moeda)}</td>
                      <td className="px-4 py-2 text-right text-sm font-semibold text-ink">{formatMoeda(item.valorTotal, orcamento.moeda)}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="border-t-2 border-line bg-brand-50">
                  <tr>
                    <td colSpan={3}></td>
                    <td className="px-4 py-2 text-right text-sm font-semibold text-ink">Subtotal:</td>
                    <td className="px-4 py-2 text-right text-sm font-semibold text-ink">{formatMoeda(orcamento.subtotal, orcamento.moeda)}</td>
                  </tr>
                  {orcamento.desconto > 0 && (
                    <tr>
                      <td colSpan={3}></td>
                      <td className="px-4 py-2 text-right text-sm text-green-600">
                        Desconto ({orcamento.descontoPercentual}%):
                      </td>
                      <td className="px-4 py-2 text-right text-sm text-green-600">
                        -{formatMoeda(orcamento.desconto, orcamento.moeda)}
                      </td>
                    </tr>
                  )}
                  <tr>
                    <td colSpan={3}></td>
                    <td className="px-4 py-2 text-right text-base font-bold text-ink">Total:</td>
                    <td className="px-4 py-2 text-right text-base font-bold text-brand-700">
                      {formatMoeda(orcamento.valorTotal, orcamento.moeda)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          {/* Observações e Condições */}
          <div className="grid gap-4 sm:grid-cols-2">
            {orcamento.observacoes && (
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Observações</p>
                <p className="mt-1 text-sm text-ink">{orcamento.observacoes}</p>
              </div>
            )}
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Condições de Pagamento</p>
              <p className="mt-1 text-sm text-ink">{orcamento.condicoesPagamento || 'Não especificado'}</p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Prazo de Entrega</p>
              <p className="mt-1 text-sm text-ink">{orcamento.prazoEntrega || 'Não especificado'}</p>
            </div>
            {orcamento.motivoRejeicao && (
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Motivo da Rejeição</p>
                <p className="mt-1 text-sm text-red-600">{orcamento.motivoRejeicao}</p>
              </div>
            )}
          </div>

          {/* Histórico */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Histórico</p>
            <div className="mt-2 flow-root">
              <ul className="-mb-8">
                {orcamento.historico.map((evento, index) => (
                  <li key={evento.id}>
                    <div className="relative pb-8">
                      {index < orcamento.historico.length - 1 && (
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
              {orcamento.status === 'rascunho' && (
                <button
                  onClick={() => onStatusChange(orcamento.id, 'enviado')}
                  className="rounded-lg bg-blue-500 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-600"
                >
                  <EnvelopeIcon className="mr-1 inline h-4 w-4" />
                  Enviar ao Cliente
                </button>
              )}
              {orcamento.status === 'enviado' && (
                <>
                  <button
                    onClick={() => onStatusChange(orcamento.id, 'aprovado')}
                    className="rounded-lg bg-green-500 px-4 py-2 text-sm font-semibold text-white hover:bg-green-600"
                  >
                    <CheckBadgeIcon className="mr-1 inline h-4 w-4" />
                    Aprovar
                  </button>
                  <button
                    onClick={() => onStatusChange(orcamento.id, 'rejeitado')}
                    className="rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white hover:bg-red-600"
                  >
                    <XCircleIcon className="mr-1 inline h-4 w-4" />
                    Rejeitar
                  </button>
                </>
              )}
              {orcamento.status === 'aprovado' && (
                <button
                  onClick={() => {/* Gerar Ordem de Serviço */}}
                  className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
                >
                  <ArrowPathIcon className="mr-1 inline h-4 w-4" />
                  Gerar OS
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
                  onEdit(orcamento)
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
export default function OrcamentosPage() {
  const [orcamentos, setOrcamentos] = useState<Orcamento[]>(ORCAMENTOS_MOCK)
  const [filtros, setFiltros] = useState<FiltrosOrcamento>({
    status: [],
    cliente: [],
    tecnico: [],
    busca: ''
  })
  const [filtrosAbertos, setFiltrosAbertos] = useState(false)
  const [modalAberto, setModalAberto] = useState(false)
  const [orcamentoSelecionado, setOrcamentoSelecionado] = useState<Orcamento | undefined>()
  const [detalhesOrcamento, setDetalhesOrcamento] = useState<Orcamento | null>(null)
  const [ordenacao, setOrdenacao] = useState<{ campo: keyof Orcamento; direcao: 'asc' | 'desc' }>({
    campo: 'dataCriacao',
    direcao: 'desc'
  })

  // Chamados disponíveis para orçamento
  const chamadosDisponiveis = useMemo(() => {
    const orcamentosUsados = new Set(orcamentos.map(o => o.chamadoId))
    return [
      { id: 'ch-0001', codigo: 'UONDO-CH-0001/2026', cliente: 'Escritório Central', servico: 'UONDO Network' },
      { id: 'ch-0002', codigo: 'UONDO-CH-0002/2026', cliente: 'Clínica Esperança', servico: 'UONDO Fix' },
      { id: 'ch-0003', codigo: 'UONDO-CH-0003/2026', cliente: 'Colégio Futuro', servico: 'UONDO Care' },
      { id: 'ch-0004', codigo: 'UONDO-CH-0004/2026', cliente: 'Loja Tech Center', servico: 'UONDO Network' },
    ].filter(ch => !orcamentosUsados.has(ch.id))
  }, [orcamentos])

  // Filtragem e ordenação
  const orcamentosFiltrados = useMemo(() => {
    let resultado = [...orcamentos]

    // Busca
    if (filtros.busca) {
      const busca = filtros.busca.toLowerCase()
      resultado = resultado.filter(o =>
        o.codigo.toLowerCase().includes(busca) ||
        o.cliente.toLowerCase().includes(busca) ||
        o.chamadoCodigo.toLowerCase().includes(busca) ||
        o.tecnico.toLowerCase().includes(busca)
      )
    }

    // Filtros
    if (filtros.status.length > 0) {
      resultado = resultado.filter(o => filtros.status.includes(o.status))
    }
    if (filtros.cliente.length > 0) {
      resultado = resultado.filter(o => filtros.cliente.includes(o.cliente))
    }
    if (filtros.tecnico.length > 0) {
      resultado = resultado.filter(o => filtros.tecnico.includes(o.tecnico))
    }
    if (filtros.valorMin) {
      resultado = resultado.filter(o => o.valorTotal >= (filtros.valorMin || 0))
    }
    if (filtros.valorMax) {
      resultado = resultado.filter(o => o.valorTotal <= (filtros.valorMax || Infinity))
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
  }, [orcamentos, filtros, ordenacao])

  // Estatísticas
  const stats = useMemo(() => {
    const total = orcamentos.length
    const aprovados = orcamentos.filter(o => o.status === 'aprovado').length
    const rejeitados = orcamentos.filter(o => o.status === 'rejeitado').length
    const pendentes = orcamentos.filter(o => ['enviado', 'em_analise'].includes(o.status)).length
    const valorTotal = orcamentos
      .filter(o => o.status === 'aprovado')
      .reduce((acc, o) => acc + o.valorTotal, 0)

    return { total, aprovados, rejeitados, pendentes, valorTotal }
  }, [orcamentos])

  // Handlers
  const handleSaveOrcamento = (data: Partial<Orcamento>) => {
    if (orcamentoSelecionado) {
      // Editar
      setOrcamentos(orcamentos.map(o =>
        o.id === orcamentoSelecionado.id
          ? { ...o, ...data }
          : o
      ))
    } else {
      // Criar novo
      const chamado = chamadosDisponiveis.find(c => c.id === data.chamadoId)
      const novoOrcamento: Orcamento = {
        id: `orc-${String(orcamentos.length + 1).padStart(4, '0')}`,
        codigo: `UONDO-ORC-${String(orcamentos.length + 1).padStart(4, '0')}/2026`,
        chamadoId: data.chamadoId || '',
        chamadoCodigo: chamado?.codigo || '',
        cliente: data.cliente || '',
        clienteId: `cli-${Date.now()}`,
        tecnico: data.tecnico || '',
        tecnicoId: `tec-${Date.now()}`,
        itens: data.itens || [],
        subtotal: data.subtotal || 0,
        desconto: data.desconto || 0,
        descontoPercentual: data.descontoPercentual || 0,
        valorTotal: data.valorTotal || 0,
        moeda: data.moeda || 'AOA',
        status: data.status as any || 'rascunho',
        dataCriacao: new Date().toISOString(),
        dataValidade: data.dataValidade || new Date().toISOString(),
        observacoes: data.observacoes || '',
        condicoesPagamento: data.condicoesPagamento || '',
        prazoEntrega: data.prazoEntrega || '',
        anexos: [],
        historico: [{
          id: `hist-${Date.now()}`,
          data: new Date().toISOString(),
          acao: 'Criação',
          usuario: 'Sistema',
          descricao: 'Orçamento criado'
        }]
      }
      setOrcamentos([novoOrcamento, ...orcamentos])
    }
    setModalAberto(false)
    setOrcamentoSelecionado(undefined)
  }

  const handleDeleteOrcamento = (id: string) => {
    if (confirm('Tem certeza que deseja excluir este orçamento?')) {
      setOrcamentos(orcamentos.filter(o => o.id !== id))
    }
  }

  const handleEditOrcamento = (orcamento: Orcamento) => {
    setOrcamentoSelecionado(orcamento)
    setModalAberto(true)
  }

  const handleStatusChange = (id: string, novoStatus: string) => {
    setOrcamentos(orcamentos.map(o => {
      if (o.id === id) {
        const historicoNovo: HistoricoOrcamento = {
          id: `hist-${Date.now()}`,
          data: new Date().toISOString(),
          acao: `Status alterado para ${novoStatus}`,
          usuario: 'Sistema',
          descricao: `Orçamento ${novoStatus === 'aprovado' ? 'aprovado' : 'rejeitado'}`,
          dadosAnteriores: { status: o.status },
          dadosNovos: { status: novoStatus }
        }
        return {
          ...o,
          status: novoStatus as any,
          dataAprovacao: novoStatus === 'aprovado' ? new Date().toISOString() : o.dataAprovacao,
          historico: [...o.historico, historicoNovo]
        }
      }
      return o
    }))
  }

  // Opções para filtros
  const opcoesStatus = Array.from(new Set(orcamentos.map(o => o.status)))
  const opcoesClientes = Array.from(new Set(orcamentos.map(o => o.cliente)))
  const opcoesTecnicos = Array.from(new Set(orcamentos.map(o => o.tecnico)))

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink">
            Orçamentos
          </h1>
          <p className="mt-1 text-muted">
            Gestão financeira de serviços e aprovações
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              setOrcamentoSelecionado(undefined)
              setModalAberto(true)
            }}
            className="flex items-center gap-2 rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-white shadow-lift transition-all hover:bg-brand-700"
          >
            <PlusIcon className="h-5 w-5" />
            Novo Orçamento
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
          <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Aprovados</p>
          <strong className="mt-1 block text-2xl text-green-600">{stats.aprovados}</strong>
        </div>
        <div className="rounded-lg border border-line bg-white/75 p-4 shadow-soft">
          <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Rejeitados</p>
          <strong className="mt-1 block text-2xl text-red-600">{stats.rejeitados}</strong>
        </div>
        <div className="rounded-lg border border-line bg-white/75 p-4 shadow-soft">
          <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Pendentes</p>
          <strong className="mt-1 block text-2xl text-amber-600">{stats.pendentes}</strong>
        </div>
        <div className="rounded-lg border border-line bg-white/75 p-4 shadow-soft">
          <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Valor Aprovado</p>
          <strong className="mt-1 block text-lg text-brand-700">
            {formatMoeda(stats.valorTotal)}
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
                placeholder="Buscar por código, cliente, chamado..."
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
              cliente: [],
              tecnico: [],
              busca: '',
              valorMin: undefined,
              valorMax: undefined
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
                    <StatusOrcamentoBadge status={status} />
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
              <label className="block text-xs font-bold uppercase tracking-[0.10em] text-muted">Valor</label>
              <div className="mt-2 space-y-2">
                <input
                  type="number"
                  placeholder="Valor mínimo"
                  className="w-full rounded-lg border border-line px-3 py-1.5 text-sm focus:border-brand-500 focus:outline-none"
                  value={filtros.valorMin || ''}
                  onChange={(e) => setFiltros({ ...filtros, valorMin: parseFloat(e.target.value) || undefined })}
                />
                <input
                  type="number"
                  placeholder="Valor máximo"
                  className="w-full rounded-lg border border-line px-3 py-1.5 text-sm focus:border-brand-500 focus:outline-none"
                  value={filtros.valorMax || ''}
                  onChange={(e) => setFiltros({ ...filtros, valorMax: parseFloat(e.target.value) || undefined })}
                />
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Tabela de Orçamentos */}
      <div className="overflow-hidden rounded-lg border border-line bg-white/75 shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-brand-50/70">
                {[
                  { campo: 'codigo', label: 'Orçamento' },
                  { campo: 'chamadoCodigo', label: 'Chamado' },
                  { campo: 'cliente', label: 'Cliente' },
                  { campo: 'tecnico', label: 'Técnico' },
                  { campo: 'status', label: 'Status' },
                  { campo: 'valorTotal', label: 'Valor' },
                  { campo: 'dataCriacao', label: 'Data' },
                  { campo: 'dataValidade', label: 'Validade' },
                  { campo: 'acoes', label: 'Ações' },
                ].map(({ campo, label }) => (
                  <th
                    key={campo}
                    onClick={() => {
                      if (campo !== 'acoes') {
                        setOrdenacao({
                          campo: campo as keyof Orcamento,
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
              {orcamentosFiltrados.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-4 py-8 text-center text-muted">
                    Nenhum orçamento encontrado
                  </td>
                </tr>
              ) : (
                orcamentosFiltrados.map((orcamento, index) => (
                  <motion.tr
                    key={orcamento.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.03 }}
                    whileHover={{ backgroundColor: 'rgba(111, 131, 115, 0.04)' }}
                    className="transition-colors cursor-pointer"
                    onClick={() => setDetalhesOrcamento(orcamento)}
                  >
                    <td className="px-4 py-3">
                      <p className="text-xs font-medium text-ink">{orcamento.codigo}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm text-muted">{orcamento.chamadoCodigo}</p>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <BuildingOfficeIcon className="h-4 w-4 text-muted" />
                        <span className="text-sm text-ink">{orcamento.cliente}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <UserIcon className="h-4 w-4 text-muted" />
                        <span className="text-sm text-ink">{orcamento.tecnico}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <StatusOrcamentoBadge status={orcamento.status} />
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm font-semibold text-brand-700">
                        {formatMoeda(orcamento.valorTotal, orcamento.moeda)}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm text-muted">
                        {new Date(orcamento.dataCriacao).toLocaleDateString('pt-PT')}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <p className={`text-sm ${new Date(orcamento.dataValidade) < new Date() ? 'text-red-600' : 'text-muted'}`}>
                        {new Date(orcamento.dataValidade).toLocaleDateString('pt-PT')}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            setDetalhesOrcamento(orcamento)
                          }}
                          className="rounded-full p-1.5 text-muted hover:bg-brand-50 hover:text-ink"
                          title="Visualizar"
                        >
                          <EyeIcon className="h-4 w-4" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            handleEditOrcamento(orcamento)
                          }}
                          className="rounded-full p-1.5 text-muted hover:bg-brand-50 hover:text-ink"
                          title="Editar"
                        >
                          <PencilIcon className="h-4 w-4" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            if (confirm('Tem certeza que deseja excluir este orçamento?')) {
                              handleDeleteOrcamento(orcamento.id)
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

        {/* Rodapé */}
        <div className="flex items-center justify-between border-t border-line px-4 py-3">
          <p className="text-sm text-muted">
            Mostrando {orcamentosFiltrados.length} de {orcamentos.length} orçamentos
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
      <ModalOrcamento
        isOpen={modalAberto}
        onClose={() => {
          setModalAberto(false)
          setOrcamentoSelecionado(undefined)
        }}
        orcamento={orcamentoSelecionado}
        onSave={handleSaveOrcamento}
        chamadosDisponiveis={chamadosDisponiveis}
      />

      <DetalhesOrcamentoModal
        orcamento={detalhesOrcamento}
        onClose={() => setDetalhesOrcamento(null)}
        onEdit={handleEditOrcamento}
        onDelete={handleDeleteOrcamento}
        onStatusChange={handleStatusChange}
      />
    </div>
  )
}