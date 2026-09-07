// ConfiguracoesPage.tsx - Tela completa de configurações do sistema
import { motion } from 'motion/react'
import { useState, useEffect, useMemo } from 'react'
import {
  Cog6ToothIcon, UserCircleIcon, BuildingOfficeIcon,
  DocumentTextIcon, BellIcon, ShieldCheckIcon,
  GlobeAltIcon, PaintBrushIcon, ServerIcon,
  KeyIcon, EnvelopeIcon, ChatBubbleLeftRightIcon,
  ClipboardDocumentCheckIcon, CurrencyDollarIcon,
  CalendarIcon, ClockIcon, TagIcon,
  PlusIcon, XMarkIcon, PencilIcon, TrashIcon,
  CheckCircleIcon, ExclamationTriangleIcon,
  ChevronDownIcon, ChevronRightIcon,
  ArrowPathIcon, EyeIcon, EyeSlashIcon,
  LanguageIcon, DevicePhoneMobileIcon,
  PrinterIcon, DocumentDuplicateIcon,
  UserGroupIcon, WrenchScrewdriverIcon
} from '@heroicons/react/24/outline'

// ==================== TIPOS ====================

// Configurações Gerais
interface ConfiguracaoGeral {
  id: string
  nomeEmpresa: string
  logo?: string
  slogan: string
  email: string
  telefone: string
  endereco: string
  cidade: string
  estado: string
  pais: string
  cep: string
  site: string
  fusoHorario: string
  moedaPadrao: string
  idiomaPadrao: string
  formatoData: string
  formatoHora: string
  numeroChamado: string
  numeroOrcamento: string
  numeroOS: string
  numeroRelatorio: string
}

// Configurações de Usuários
interface ConfiguracaoUsuario {
  id: string
  nome: string
  email: string
  papel: string
  permissoes: string[]
  status: 'ativo' | 'inativo'
  ultimoAcesso?: string
  criadoEm: string
}

// Configurações de Catálogos
interface CatalogoItem {
  id: string
  codigo: string
  nome: string
  descricao: string
  ativo: boolean
  ordem: number
  cor?: string
  icone?: string
  metadata?: Record<string, any>
}

interface Catalogo {
  id: string
  nome: string
  descricao: string
  itens: CatalogoItem[]
}

// Configurações de Notificações
interface ConfiguracaoNotificacao {
  id: string
  tipo: string
  canal: 'email' | 'whatsapp' | 'sms' | 'push'
  ativo: boolean
  destinatarios: string[]
  template: string
  evento: string
}

// Configurações de SLA
interface ConfiguracaoSLA {
  id: string
  nome: string
  prioridade: string
  tempoResposta: number // em horas
  tempoResolucao: number // em horas
  escalonamento: boolean
  nivelEscalonamento: number
  notificar: boolean
  ativo: boolean
}

// ==================== DADOS MOCK ====================

const CONFIGURACAO_GERAL_MOCK: ConfiguracaoGeral = {
  id: 'config-001',
  nomeEmpresa: 'UONDO Desk',
  slogan: 'Soluções em Tecnologia',
  email: 'contato@uondo.ao',
  telefone: '+244 923 456 789',
  endereco: 'Rua Principal, 123',
  cidade: 'Luanda',
  estado: 'Luanda',
  pais: 'Angola',
  cep: '0000-000',
  site: 'www.uondo.ao',
  fusoHorario: 'Africa/Luanda',
  moedaPadrao: 'AOA',
  idiomaPadrao: 'pt-PT',
  formatoData: 'DD/MM/YYYY',
  formatoHora: 'HH:mm',
  numeroChamado: 'UONDO-CH-{SEQ}/{YEAR}',
  numeroOrcamento: 'UONDO-ORC-{SEQ}/{YEAR}',
  numeroOS: 'UONDO-OS-{SEQ}/{YEAR}',
  numeroRelatorio: 'UONDO-RPT-{SEQ}/{YEAR}'
}

const CATALOGOS_MOCK: Catalogo[] = [
  {
    id: 'cat-status',
    nome: 'Status de Chamados',
    descricao: 'Estados do fluxo de chamados',
    itens: [
      { id: 'st1', codigo: 'REC', nome: 'Recebido', descricao: 'Chamado recebido', ativo: true, ordem: 1, cor: '#ef4444' },
      { id: 'st2', codigo: 'TRI', nome: 'Em triagem', descricao: 'Chamado em triagem', ativo: true, ordem: 2, cor: '#f59e0b' },
      { id: 'st3', codigo: 'DIA', nome: 'Em diagnóstico', descricao: 'Chamado em diagnóstico', ativo: true, ordem: 3, cor: '#8b5cf6' },
      { id: 'st4', codigo: 'APR', nome: 'Aguardando aprovação', descricao: 'Aguardando aprovação do orçamento', ativo: true, ordem: 4, cor: '#6F8373' },
      { id: 'st5', codigo: 'EXE', nome: 'Em execução', descricao: 'Chamado em execução', ativo: true, ordem: 5, cor: '#3b82f6' },
      { id: 'st6', codigo: 'CON', nome: 'Concluído', descricao: 'Chamado concluído', ativo: true, ordem: 6, cor: '#22c55e' }
    ]
  },
  {
    id: 'cat-prioridade',
    nome: 'Prioridades',
    descricao: 'Níveis de prioridade dos chamados',
    itens: [
      { id: 'pr1', codigo: 'CRI', nome: 'Crítica', descricao: 'Prioridade crítica - 4h SLA', ativo: true, ordem: 1, cor: '#ef4444' },
      { id: 'pr2', codigo: 'ALT', nome: 'Alta', descricao: 'Prioridade alta - 24h SLA', ativo: true, ordem: 2, cor: '#f97316' },
      { id: 'pr3', codigo: 'MED', nome: 'Média', descricao: 'Prioridade média - 72h SLA', ativo: true, ordem: 3, cor: '#f59e0b' },
      { id: 'pr4', codigo: 'BAI', nome: 'Baixa', descricao: 'Prioridade baixa - 120h SLA', ativo: true, ordem: 4, cor: '#22c55e' }
    ]
  },
  {
    id: 'cat-servico',
    nome: 'Tipos de Serviço',
    descricao: 'Catálogo de serviços oferecidos',
    itens: [
      { id: 'sv1', codigo: 'NET', nome: 'UONDO Network', descricao: 'Serviços de rede', ativo: true, ordem: 1 },
      { id: 'sv2', codigo: 'FIX', nome: 'UONDO Fix', descricao: 'Serviços de reparo', ativo: true, ordem: 2 },
      { id: 'sv3', codigo: 'CAR', nome: 'UONDO Care', descricao: 'Serviços de manutenção', ativo: true, ordem: 3 },
      { id: 'sv4', codigo: 'CLD', nome: 'UONDO Cloud', descricao: 'Serviços de cloud', ativo: true, ordem: 4 },
      { id: 'sv5', codigo: 'SEC', nome: 'UONDO Security', descricao: 'Serviços de segurança', ativo: true, ordem: 5 }
    ]
  },
  {
    id: 'cat-cliente',
    nome: 'Tipos de Cliente',
    descricao: 'Segmentação de clientes',
    itens: [
      { id: 'cl1', codigo: 'EMP', nome: 'Empresa', descricao: 'Empresas privadas', ativo: true, ordem: 1 },
      { id: 'cl2', codigo: 'CLI', nome: 'Clínica', descricao: 'Clínicas e hospitais', ativo: true, ordem: 2 },
      { id: 'cl3', codigo: 'ESC', nome: 'Escola', descricao: 'Escolas e universidades', ativo: true, ordem: 3 },
      { id: 'cl4', codigo: 'LOJ', nome: 'Loja', descricao: 'Lojas e comércios', ativo: true, ordem: 4 },
      { id: 'cl5', codigo: 'INS', nome: 'Instituição', descricao: 'Instituições públicas', ativo: true, ordem: 5 }
    ]
  }
]

const USUARIOS_MOCK: ConfiguracaoUsuario[] = [
  { id: 'usr1', nome: 'João Silva', email: 'joao@uondo.ao', papel: 'Administrador', permissoes: ['*'], status: 'ativo', ultimoAcesso: new Date().toISOString(), criadoEm: new Date().toISOString() },
  { id: 'usr2', nome: 'Carlos Santos', email: 'carlos@uondo.ao', papel: 'Técnico', permissoes: ['chamados.view', 'chamados.edit', 'atendimentos.view', 'atendimentos.edit'], status: 'ativo', ultimoAcesso: new Date(Date.now() - 3600000).toISOString(), criadoEm: new Date().toISOString() },
  { id: 'usr3', nome: 'Ana Oliveira', email: 'ana@uondo.ao', papel: 'Técnico', permissoes: ['chamados.view', 'chamados.edit', 'atendimentos.view', 'atendimentos.edit'], status: 'ativo', ultimoAcesso: new Date(Date.now() - 7200000).toISOString(), criadoEm: new Date().toISOString() },
  { id: 'usr4', nome: 'Pedro Costa', email: 'pedro@uondo.ao', papel: 'Operador', permissoes: ['chamados.view', 'chamados.create', 'clientes.view'], status: 'ativo', ultimoAcesso: new Date(Date.now() - 86400000).toISOString(), criadoEm: new Date().toISOString() },
  { id: 'usr5', nome: 'Maria Ferreira', email: 'maria@uondo.ao', papel: 'Cliente', permissoes: ['chamados.view.own', 'chamados.create'], status: 'ativo', ultimoAcesso: new Date(Date.now() - 172800000).toISOString(), criadoEm: new Date().toISOString() }
]

const NOTIFICACOES_MOCK: ConfiguracaoNotificacao[] = [
  { id: 'not1', tipo: 'Novo Chamado', canal: 'email', ativo: true, destinatarios: ['operadores@uondo.ao'], template: 'novo_chamado', evento: 'chamado.criado' },
  { id: 'not2', tipo: 'Status Alterado', canal: 'email', ativo: true, destinatarios: ['tecnico@uondo.ao'], template: 'status_alterado', evento: 'chamado.status' },
  { id: 'not3', tipo: 'Orçamento Aprovado', canal: 'email', ativo: true, destinatarios: ['financeiro@uondo.ao'], template: 'orcamento_aprovado', evento: 'orcamento.aprovado' },
  { id: 'not4', tipo: 'SLA Violado', canal: 'push', ativo: true, destinatarios: ['supervisores@uondo.ao'], template: 'sla_violado', evento: 'sla.violado' },
  { id: 'not5', tipo: 'Novo Atendimento', canal: 'whatsapp', ativo: false, destinatarios: ['cliente@empresa.ao'], template: 'novo_atendimento', evento: 'atendimento.criado' }
]

const SLAS_MOCK: ConfiguracaoSLA[] = [
  { id: 'sla1', nome: 'SLA Crítico', prioridade: 'Crítica', tempoResposta: 1, tempoResolucao: 4, escalonamento: true, nivelEscalonamento: 2, notificar: true, ativo: true },
  { id: 'sla2', nome: 'SLA Alta', prioridade: 'Alta', tempoResposta: 2, tempoResolucao: 24, escalonamento: true, nivelEscalonamento: 1, notificar: true, ativo: true },
  { id: 'sla3', nome: 'SLA Média', prioridade: 'Média', tempoResposta: 4, tempoResolucao: 72, escalonamento: false, nivelEscalonamento: 0, notificar: true, ativo: true },
  { id: 'sla4', nome: 'SLA Baixa', prioridade: 'Baixa', tempoResposta: 8, tempoResolucao: 120, escalonamento: false, nivelEscalonamento: 0, notificar: false, ativo: true }
]

// ==================== COMPONENTES ====================

// Componente de Seção
const SecaoConfiguracao = ({
  titulo,
  icone,
  children,
  descricao
}: {
  titulo: string
  icone?: React.ReactNode
  children: React.ReactNode
  descricao?: string
}) => {
  const [expandido, setExpandido] = useState(true)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-lg border border-line bg-white/75 shadow-soft"
    >
      <button
        onClick={() => setExpandido(!expandido)}
        className="flex w-full items-center justify-between rounded-t-lg p-4 hover:bg-brand-50/50"
      >
        <div className="flex items-center gap-3">
          {icone && <span className="text-brand-500">{icone}</span>}
          <div className="text-left">
            <h3 className="font-semibold text-ink">{titulo}</h3>
            {descricao && <p className="text-sm text-muted">{descricao}</p>}
          </div>
        </div>
        <ChevronDownIcon
          className={`h-5 w-5 text-muted transition-transform ${expandido ? 'rotate-180' : ''}`}
        />
      </button>
      {expandido && (
        <div className="border-t border-line p-4">{children}</div>
      )}
    </motion.div>
  )
}

// Componente de Campo de Configuração
const CampoConfiguracao = ({
  label,
  valor,
  onChange,
  tipo = 'text',
  options,
  placeholder
}: {
  label: string
  valor: string | number | boolean
  onChange: (valor: any) => void
  tipo?: 'text' | 'number' | 'select' | 'checkbox' | 'textarea'
  options?: { label: string; value: string }[]
  placeholder?: string
}) => {
  return (
    <div className="space-y-1">
      <label className="block text-sm font-medium text-ink">{label}</label>
      {tipo === 'checkbox' ? (
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={valor as boolean}
            onChange={(e) => onChange(e.target.checked)}
            className="h-4 w-4 rounded border-line text-brand-500 focus:ring-brand-500"
          />
          <span className="text-sm text-muted">{valor ? 'Ativo' : 'Inativo'}</span>
        </div>
      ) : tipo === 'select' ? (
        <select
          value={valor as string}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-lg border border-line px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
        >
          {options?.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : tipo === 'textarea' ? (
        <textarea
          value={valor as string}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-lg border border-line px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
          rows={3}
          placeholder={placeholder}
        />
      ) : (
        <input
          type={tipo}
          value={valor as string | number}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-lg border border-line px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
          placeholder={placeholder}
        />
      )}
    </div>
  )
}

// Modal de Edição de Catálogo
const ModalCatalogoItem = ({
  isOpen,
  onClose,
  item,
  onSave,
  catalogoNome
}: {
  isOpen: boolean
  onClose: () => void
  item?: CatalogoItem
  onSave: (data: Partial<CatalogoItem>) => void
  catalogoNome: string
}) => {
  const [formData, setFormData] = useState<Partial<CatalogoItem>>({
    nome: '',
    codigo: '',
    descricao: '',
    ativo: true,
    cor: '#6F8373'
  })

  useEffect(() => {
    if (item) {
      setFormData(item)
    } else {
      setFormData({
        nome: '',
        codigo: '',
        descricao: '',
        ativo: true,
        cor: '#6F8373'
      })
    }
  }, [item])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-line pb-4">
          <h2 className="font-display text-xl font-bold text-ink">
            {item ? 'Editar Item' : 'Novo Item'} - {catalogoNome}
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
          <div>
            <label className="block text-sm font-semibold text-ink">Código *</label>
            <input
              type="text"
              className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
              value={formData.codigo || ''}
              onChange={(e) => setFormData({ ...formData, codigo: e.target.value.toUpperCase() })}
              required
              maxLength={10}
              placeholder="Ex: NET"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-ink">Nome *</label>
            <input
              type="text"
              className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
              value={formData.nome || ''}
              onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-ink">Descrição</label>
            <textarea
              className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
              rows={2}
              value={formData.descricao || ''}
              onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
            />
          </div>

          <div className="flex items-center gap-4">
            <div className="flex-1">
              <label className="block text-sm font-semibold text-ink">Ativo</label>
              <input
                type="checkbox"
                checked={formData.ativo || false}
                onChange={(e) => setFormData({ ...formData, ativo: e.target.checked })}
                className="mt-1 h-4 w-4 rounded border-line text-brand-500 focus:ring-brand-500"
              />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-semibold text-ink">Cor</label>
              <input
                type="color"
                value={formData.cor || '#6F8373'}
                onChange={(e) => setFormData({ ...formData, cor: e.target.value })}
                className="mt-1 h-10 w-full cursor-pointer rounded-lg border border-line"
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
              {item ? 'Salvar' : 'Criar'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}

// Modal de Edição de Usuário
const ModalUsuario = ({
  isOpen,
  onClose,
  usuario,
  onSave
}: {
  isOpen: boolean
  onClose: () => void
  usuario?: ConfiguracaoUsuario
  onSave: (data: Partial<ConfiguracaoUsuario>) => void
}) => {
  const [formData, setFormData] = useState<Partial<ConfiguracaoUsuario>>({
    nome: '',
    email: '',
    papel: 'Técnico',
    permissoes: [],
    status: 'ativo'
  })

  useEffect(() => {
    if (usuario) {
      setFormData(usuario)
    }
  }, [usuario])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-line pb-4">
          <h2 className="font-display text-xl font-bold text-ink">
            {usuario ? 'Editar Usuário' : 'Novo Usuário'}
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
          <div>
            <label className="block text-sm font-semibold text-ink">Nome *</label>
            <input
              type="text"
              className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
              value={formData.nome || ''}
              onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-ink">Email *</label>
            <input
              type="email"
              className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
              value={formData.email || ''}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-ink">Papel *</label>
            <select
              className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
              value={formData.papel || 'Técnico'}
              onChange={(e) => setFormData({ ...formData, papel: e.target.value })}
              required
            >
              <option value="Administrador">Administrador</option>
              <option value="Técnico">Técnico</option>
              <option value="Operador">Operador</option>
              <option value="Cliente">Cliente</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-ink">Status</label>
            <select
              className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
              value={formData.status || 'ativo'}
              onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
            >
              <option value="ativo">Ativo</option>
              <option value="inativo">Inativo</option>
            </select>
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
              {usuario ? 'Salvar' : 'Criar'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}

// ==================== PÁGINA PRINCIPAL ====================
export default function ConfiguracoesPage() {
  const [configGeral, setConfigGeral] = useState<ConfiguracaoGeral>(CONFIGURACAO_GERAL_MOCK)
  const [catalogos, setCatalogos] = useState<Catalogo[]>(CATALOGOS_MOCK)
  const [usuarios, setUsuarios] = useState<ConfiguracaoUsuario[]>(USUARIOS_MOCK)
  const [notificacoes, setNotificacoes] = useState<ConfiguracaoNotificacao[]>(NOTIFICACOES_MOCK)
  const [slas, setSlas] = useState<ConfiguracaoSLA[]>(SLAS_MOCK)

  const [secaoAtiva, setSecaoAtiva] = useState('geral')
  const [modalCatalogoAberto, setModalCatalogoAberto] = useState(false)
  const [modalUsuarioAberto, setModalUsuarioAberto] = useState(false)
  const [itemEditando, setItemEditando] = useState<CatalogoItem | undefined>()
  const [usuarioEditando, setUsuarioEditando] = useState<ConfiguracaoUsuario | undefined>()
  const [catalogoAtual, setCatalogoAtual] = useState<string>('')

  // Handlers para Configurações Gerais
  const handleGeralChange = (campo: keyof ConfiguracaoGeral, valor: any) => {
    setConfigGeral({ ...configGeral, [campo]: valor })
  }

  // Handlers para Catálogos
  const handleCatalogoSave = (data: Partial<CatalogoItem>) => {
    if (itemEditando) {
      // Editar
      setCatalogos(catalogos.map(cat => {
        if (cat.id === catalogoAtual) {
          return {
            ...cat,
            itens: cat.itens.map(item =>
              item.id === itemEditando.id
                ? { ...item, ...data } as CatalogoItem
                : item
            )
          }
        }
        return cat
      }))
    } else {
      // Criar novo
      const novoItem: CatalogoItem = {
        id: `item-${Date.now()}`,
        codigo: data.codigo || '',
        nome: data.nome || '',
        descricao: data.descricao || '',
        ativo: data.ativo || true,
        ordem: 999,
        cor: data.cor || '#6F8373'
      }
      setCatalogos(catalogos.map(cat => {
        if (cat.id === catalogoAtual) {
          return { ...cat, itens: [...cat.itens, novoItem] }
        }
        return cat
      }))
    }
    setModalCatalogoAberto(false)
    setItemEditando(undefined)
  }

  const handleCatalogoDelete = (catalogoId: string, itemId: string) => {
    if (confirm('Tem certeza que deseja excluir este item?')) {
      setCatalogos(catalogos.map(cat => {
        if (cat.id === catalogoId) {
          return {
            ...cat,
            itens: cat.itens.filter(item => item.id !== itemId)
          }
        }
        return cat
      }))
    }
  }

  // Handlers para Usuários
  const handleUsuarioSave = (data: Partial<ConfiguracaoUsuario>) => {
    if (usuarioEditando) {
      setUsuarios(usuarios.map(u =>
        u.id === usuarioEditando.id
          ? { ...u, ...data } as ConfiguracaoUsuario
          : u
      ))
    } else {
      const novoUsuario: ConfiguracaoUsuario = {
        id: `usr-${Date.now()}`,
        nome: data.nome || '',
        email: data.email || '',
        papel: data.papel || 'Técnico',
        permissoes: data.permissoes || [],
        status: data.status as any || 'ativo',
        criadoEm: new Date().toISOString()
      }
      setUsuarios([...usuarios, novoUsuario])
    }
    setModalUsuarioAberto(false)
    setUsuarioEditando(undefined)
  }

  const handleUsuarioDelete = (id: string) => {
    if (confirm('Tem certeza que deseja excluir este usuário?')) {
      setUsuarios(usuarios.filter(u => u.id !== id))
    }
  }

  // Handlers para Notificações
  const handleNotificacaoToggle = (id: string) => {
    setNotificacoes(notificacoes.map(n =>
      n.id === id ? { ...n, ativo: !n.ativo } : n
    ))
  }

  // Handlers para SLA
  const handleSLAToggle = (id: string) => {
    setSlas(slas.map(sla =>
      sla.id === id ? { ...sla, ativo: !sla.ativo } : sla
    ))
  }

  const menuItems = [
    { id: 'geral', label: 'Geral', icone: <Cog6ToothIcon className="h-5 w-5" /> },
    { id: 'usuarios', label: 'Usuários', icone: <UserCircleIcon className="h-5 w-5" /> },
    { id: 'catalogos', label: 'Catálogos', icone: <TagIcon className="h-5 w-5" /> },
    { id: 'notificacoes', label: 'Notificações', icone: <BellIcon className="h-5 w-5" /> },
    { id: 'sla', label: 'SLA', icone: <ClockIcon className="h-5 w-5" /> }
  ]

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <header>
        <h1 className="font-display text-2xl font-bold text-ink">Configurações</h1>
        <p className="mt-1 text-muted">Administração completa do sistema</p>
      </header>

      {/* Menu Lateral / Conteúdo */}
      <div className="flex flex-col gap-6 lg:flex-row">
        {/* Menu */}
        <div className="lg:w-64 flex-shrink-0">
          <nav className="space-y-1 rounded-lg border border-line bg-white/75 p-2 shadow-soft">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setSecaoAtiva(item.id)}
                className={`flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-all ${
                  secaoAtiva === item.id
                    ? 'bg-brand-500 text-white shadow-lift'
                    : 'text-ink hover:bg-brand-50'
                }`}
              >
                {item.icone}
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Conteúdo */}
        <div className="flex-1 space-y-4">
          {/* Configurações Gerais */}
          {secaoAtiva === 'geral' && (
            <SecaoConfiguracao
              titulo="Configurações Gerais"
              icone={<Cog6ToothIcon className="h-6 w-6" />}
              descricao="Configure as informações básicas do sistema"
            >
              <div className="grid gap-4 md:grid-cols-2">
                <CampoConfiguracao
                  label="Nome da Empresa"
                  valor={configGeral.nomeEmpresa}
                  onChange={(v) => handleGeralChange('nomeEmpresa', v)}
                />
                <CampoConfiguracao
                  label="Slogan"
                  valor={configGeral.slogan}
                  onChange={(v) => handleGeralChange('slogan', v)}
                />
                <CampoConfiguracao
                  label="Email"
                  valor={configGeral.email}
                  onChange={(v) => handleGeralChange('email', v)}
                />
                <CampoConfiguracao
                  label="Telefone"
                  valor={configGeral.telefone}
                  onChange={(v) => handleGeralChange('telefone', v)}
                />
                <CampoConfiguracao
                  label="Endereço"
                  valor={configGeral.endereco}
                  onChange={(v) => handleGeralChange('endereco', v)}
                  tipo="textarea"
                />
                <div className="grid gap-4 md:col-span-2 md:grid-cols-3">
                  <CampoConfiguracao
                    label="Cidade"
                    valor={configGeral.cidade}
                    onChange={(v) => handleGeralChange('cidade', v)}
                  />
                  <CampoConfiguracao
                    label="Estado"
                    valor={configGeral.estado}
                    onChange={(v) => handleGeralChange('estado', v)}
                  />
                  <CampoConfiguracao
                    label="País"
                    valor={configGeral.pais}
                    onChange={(v) => handleGeralChange('pais', v)}
                  />
                </div>
                <CampoConfiguracao
                  label="Site"
                  valor={configGeral.site}
                  onChange={(v) => handleGeralChange('site', v)}
                />
                <CampoConfiguracao
                  label="Fuso Horário"
                  valor={configGeral.fusoHorario}
                  onChange={(v) => handleGeralChange('fusoHorario', v)}
                />
                <CampoConfiguracao
                  label="Moeda Padrão"
                  valor={configGeral.moedaPadrao}
                  onChange={(v) => handleGeralChange('moedaPadrao', v)}
                  tipo="select"
                  options={[
                    { label: 'AOA - Kwanza', value: 'AOA' },
                    { label: 'USD - Dólar', value: 'USD' },
                    { label: 'EUR - Euro', value: 'EUR' }
                  ]}
                />
                <CampoConfiguracao
                  label="Idioma Padrão"
                  valor={configGeral.idiomaPadrao}
                  onChange={(v) => handleGeralChange('idiomaPadrao', v)}
                  tipo="select"
                  options={[
                    { label: 'Português (PT)', value: 'pt-PT' },
                    { label: 'Português (BR)', value: 'pt-BR' },
                    { label: 'Inglês', value: 'en-US' },
                    { label: 'Espanhol', value: 'es-ES' }
                  ]}
                />
              </div>
              <div className="mt-4 border-t border-line pt-4">
                <h4 className="text-sm font-semibold text-ink">Formato de Documentos</h4>
                <div className="mt-2 grid gap-4 md:grid-cols-2">
                  <CampoConfiguracao
                    label="Formato Chamado"
                    valor={configGeral.numeroChamado}
                    onChange={(v) => handleGeralChange('numeroChamado', v)}
                    placeholder="UONDO-CH-{SEQ}/{YEAR}"
                  />
                  <CampoConfiguracao
                    label="Formato Orçamento"
                    valor={configGeral.numeroOrcamento}
                    onChange={(v) => handleGeralChange('numeroOrcamento', v)}
                    placeholder="UONDO-ORC-{SEQ}/{YEAR}"
                  />
                  <CampoConfiguracao
                    label="Formato Ordem de Serviço"
                    valor={configGeral.numeroOS}
                    onChange={(v) => handleGeralChange('numeroOS', v)}
                    placeholder="UONDO-OS-{SEQ}/{YEAR}"
                  />
                  <CampoConfiguracao
                    label="Formato Relatório"
                    valor={configGeral.numeroRelatorio}
                    onChange={(v) => handleGeralChange('numeroRelatorio', v)}
                    placeholder="UONDO-RPT-{SEQ}/{YEAR}"
                  />
                </div>
                <p className="mt-2 text-xs text-muted">
                  Use {'{SEQ}'} para número sequencial e {'{YEAR}'} para ano atual
                </p>
              </div>
              <div className="mt-4 flex justify-end border-t border-line pt-4">
                <button className="rounded-lg bg-brand-500 px-6 py-2 text-sm font-semibold text-white shadow-lift hover:bg-brand-700">
                  Salvar Configurações
                </button>
              </div>
            </SecaoConfiguracao>
          )}

          {/* Usuários */}
          {secaoAtiva === 'usuarios' && (
            <SecaoConfiguracao
              titulo="Usuários do Sistema"
              icone={<UserGroupIcon className="h-6 w-6" />}
              descricao="Gerencie usuários e permissões"
            >
              <div className="flex justify-end mb-4">
                <button
                  onClick={() => {
                    setUsuarioEditando(undefined)
                    setModalUsuarioAberto(true)
                  }}
                  className="flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
                >
                  <PlusIcon className="h-4 w-4" />
                  Novo Usuário
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-line">
                      <th className="px-3 py-2 text-xs font-bold uppercase tracking-[0.05em] text-muted">Usuário</th>
                      <th className="px-3 py-2 text-xs font-bold uppercase tracking-[0.05em] text-muted">Email</th>
                      <th className="px-3 py-2 text-xs font-bold uppercase tracking-[0.05em] text-muted">Papel</th>
                      <th className="px-3 py-2 text-xs font-bold uppercase tracking-[0.05em] text-muted">Status</th>
                      <th className="px-3 py-2 text-xs font-bold uppercase tracking-[0.05em] text-muted">Último Acesso</th>
                      <th className="px-3 py-2 text-xs font-bold uppercase tracking-[0.05em] text-muted">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {usuarios.map((usuario) => (
                      <tr key={usuario.id} className="hover:bg-brand-50/50">
                        <td className="px-3 py-2 font-medium text-ink">{usuario.nome}</td>
                        <td className="px-3 py-2 text-muted">{usuario.email}</td>
                        <td className="px-3 py-2">
                          <span className="rounded-full bg-brand-100 px-2 py-0.5 text-xs text-brand-700">
                            {usuario.papel}
                          </span>
                        </td>
                        <td className="px-3 py-2">
                          <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${
                            usuario.status === 'ativo'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {usuario.status === 'ativo' ? '🟢 Ativo' : '🔴 Inativo'}
                          </span>
                        </td>
                        <td className="px-3 py-2 text-xs text-muted">
                          {usuario.ultimoAcesso ? new Date(usuario.ultimoAcesso).toLocaleDateString('pt-PT') : '-'}
                        </td>
                        <td className="px-3 py-2">
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => {
                                setUsuarioEditando(usuario)
                                setModalUsuarioAberto(true)
                              }}
                              className="rounded-full p-1 text-muted hover:bg-brand-50 hover:text-ink"
                            >
                              <PencilIcon className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleUsuarioDelete(usuario.id)}
                              className="rounded-full p-1 text-muted hover:bg-red-50 hover:text-red-600"
                            >
                              <TrashIcon className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </SecaoConfiguracao>
          )}

          {/* Catálogos */}
          {secaoAtiva === 'catalogos' && (
            <SecaoConfiguracao
              titulo="Catálogos do Sistema"
              icone={<TagIcon className="h-6 w-6" />}
              descricao="Gerencie os catálogos e opções do sistema"
            >
              <div className="space-y-6">
                {catalogos.map((catalogo) => (
                  <div key={catalogo.id} className="rounded-lg border border-line">
                    <div className="flex items-center justify-between border-b border-line bg-brand-50/50 p-3">
                      <div>
                        <h4 className="font-semibold text-ink">{catalogo.nome}</h4>
                        <p className="text-sm text-muted">{catalogo.descricao}</p>
                      </div>
                      <button
                        onClick={() => {
                          setCatalogoAtual(catalogo.id)
                          setItemEditando(undefined)
                          setModalCatalogoAberto(true)
                        }}
                        className="flex items-center gap-1 rounded-lg bg-brand-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-700"
                      >
                        <PlusIcon className="h-3 w-3" />
                        Adicionar
                      </button>
                    </div>
                    <div className="p-3">
                      <div className="flex flex-wrap gap-2">
                        {catalogo.itens.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-sm"
                            style={{ borderColor: item.cor || '#6F8373' }}
                          >
                            {item.cor && (
                              <span
                                className="h-3 w-3 rounded-full"
                                style={{ backgroundColor: item.cor }}
                              />
                            )}
                            <span className={item.ativo ? 'text-ink' : 'text-muted line-through'}>
                              {item.nome}
                            </span>
                            {item.codigo && (
                              <span className="text-xs text-muted">({item.codigo})</span>
                            )}
                            <button
                              onClick={() => {
                                setCatalogoAtual(catalogo.id)
                                setItemEditando(item)
                                setModalCatalogoAberto(true)
                              }}
                              className="rounded-full p-1 text-muted hover:bg-brand-50 hover:text-ink"
                            >
                              <PencilIcon className="h-3 w-3" />
                            </button>
                            <button
                              onClick={() => handleCatalogoDelete(catalogo.id, item.id)}
                              className="rounded-full p-1 text-muted hover:bg-red-50 hover:text-red-600"
                            >
                              <XMarkIcon className="h-3 w-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </SecaoConfiguracao>
          )}

          {/* Notificações */}
          {secaoAtiva === 'notificacoes' && (
            <SecaoConfiguracao
              titulo="Notificações"
              icone={<BellIcon className="h-6 w-6" />}
              descricao="Configure os canais e eventos de notificação"
            >
              <div className="space-y-3">
                {notificacoes.map((notificacao) => (
                  <div
                    key={notificacao.id}
                    className="flex items-center justify-between rounded-lg border border-line p-4"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-ink">{notificacao.tipo}</span>
                        <span className="rounded-full bg-brand-100 px-2 py-0.5 text-xs text-brand-700">
                          {notificacao.canal}
                        </span>
                      </div>
                      <p className="text-sm text-muted">
                        Destinatários: {notificacao.destinatarios.join(', ')}
                      </p>
                      <p className="text-xs text-muted">Evento: {notificacao.evento}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleNotificacaoToggle(notificacao.id)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          notificacao.ativo ? 'bg-brand-500' : 'bg-gray-300'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            notificacao.ativo ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                      <span className="text-sm text-muted">
                        {notificacao.ativo ? 'Ativo' : 'Inativo'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </SecaoConfiguracao>
          )}

          {/* SLA */}
          {secaoAtiva === 'sla' && (
            <SecaoConfiguracao
              titulo="Acordos de Nível de Serviço (SLA)"
              icone={<ClockIcon className="h-6 w-6" />}
              descricao="Configure os SLAs por prioridade"
            >
              <div className="space-y-4">
                {slas.map((sla) => (
                  <div
                    key={sla.id}
                    className="rounded-lg border border-line p-4"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-ink">{sla.nome}</span>
                          <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                            sla.prioridade === 'Crítica' ? 'bg-red-100 text-red-800' :
                            sla.prioridade === 'Alta' ? 'bg-orange-100 text-orange-800' :
                            sla.prioridade === 'Média' ? 'bg-amber-100 text-amber-800' :
                            'bg-green-100 text-green-800'
                          }`}>
                            {sla.prioridade}
                          </span>
                        </div>
                        <div className="mt-1 flex gap-4 text-sm text-muted">
                          <span>⏱️ Resposta: {sla.tempoResposta}h</span>
                          <span>✅ Resolução: {sla.tempoResolucao}h</span>
                          {sla.escalonamento && (
                            <span>📈 Escalonamento: Nível {sla.nivelEscalonamento}</span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleSLAToggle(sla.id)}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                            sla.ativo ? 'bg-brand-500' : 'bg-gray-300'
                          }`}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                              sla.ativo ? 'translate-x-6' : 'translate-x-1'
                            }`}
                          />
                        </button>
                        <span className="text-sm text-muted">
                          {sla.ativo ? 'Ativo' : 'Inativo'}
                        </span>
                      </div>
                    </div>
                    <div className="mt-2 flex items-center gap-4 text-xs">
                      <span className={sla.notificar ? 'text-green-600' : 'text-muted'}>
                        {sla.notificar ? '🔔 Notificar violações' : '🔕 Sem notificações'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </SecaoConfiguracao>
          )}
        </div>
      </div>

      {/* Modais */}
      <ModalCatalogoItem
        isOpen={modalCatalogoAberto}
        onClose={() => {
          setModalCatalogoAberto(false)
          setItemEditando(undefined)
        }}
        item={itemEditando}
        onSave={handleCatalogoSave}
        catalogoNome={catalogos.find(c => c.id === catalogoAtual)?.nome || ''}
      />

      <ModalUsuario
        isOpen={modalUsuarioAberto}
        onClose={() => {
          setModalUsuarioAberto(false)
          setUsuarioEditando(undefined)
        }}
        usuario={usuarioEditando}
        onSave={handleUsuarioSave}
      />
    </div>
  )
}