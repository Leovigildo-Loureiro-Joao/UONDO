// TecnicosPage.tsx - Tela completa de gestão de técnicos
import { motion } from 'motion/react'
import { useState, useEffect, useMemo } from 'react'
import {
  PlusIcon, MagnifyingGlassIcon, FunnelIcon,
  XMarkIcon, ChevronDownIcon, ChevronUpIcon,
  UserIcon, UserGroupIcon, UserPlusIcon,
  CheckCircleIcon, ExclamationTriangleIcon,
  PencilIcon, TrashIcon, EyeIcon,
  CalendarIcon, ClockIcon, ChartBarIcon,
  TrophyIcon, StarIcon, PhoneIcon,
  EnvelopeIcon, BuildingOfficeIcon,
  WrenchScrewdriverIcon, AcademicCapIcon,
  BriefcaseIcon, MapPinIcon, LinkIcon,
  ArrowPathIcon, PrinterIcon,
  DocumentTextIcon
} from '@heroicons/react/24/outline'

// ==================== TIPOS ====================
interface Tecnico {
  id: string
  codigo: string
  nome: string
  email: string
  telefone: string
  cargo: string
  especialidade: string
  especialidades: string[]
  nivel: 'junior' | 'pleno' | 'senior' | 'especialista'
  status: 'ativo' | 'inativo' | 'ferias' | 'licenca'
  dataContratacao: string
  dataNascimento?: string
  genero?: string
  endereco?: string
  cidade?: string
  estado?: string
  cep?: string
  foto?: string
  biografia?: string
  certificacoes: Certificacao[]
  habilidades: string[]
  idiomas: string[]
  chamadosConcluidos: number
  chamadosEmAndamento: number
  chamadosPendentes: number
  tempoMedio: number // em horas
  taxaSucesso: number // percentual
  avaliacaoMedia: number // 1-5
  cargaAtual: number // número de chamados ativos
  capacidadeMaxima: number
  disponibilidade: 'disponivel' | 'ocupado' | 'indisponivel'
  ultimoAtendimento?: string
  historico: HistoricoTecnico[]
  metricas: MetricasTecnico
  equipe?: string
  supervisor?: string
  observacoes: string
  tags: string[]
}

interface Certificacao {
  id: string
  nome: string
  emissor: string
  dataObtencao: string
  dataValidade?: string
  codigo?: string
  url?: string
}

interface HistoricoTecnico {
  id: string
  data: string
  acao: string
  descricao: string
  usuario: string
}

interface MetricasTecnico {
  produtividade: number
  eficiencia: number
  qualidade: number
  pontualidade: number
  satisfacao: number
  ticketsPorDia: number
  tempoMedioResolucao: number
  slaCumprido: number
  reaberturas: number
}

interface FiltrosTecnico {
  status: string[]
  nivel: string[]
  especialidade: string[]
  disponibilidade: string[]
  equipe: string[]
  busca: string
}

// ==================== DADOS MOCK ====================
const GERAR_TECNICOS_MOCK = (): Tecnico[] => {
  const nomes = ['Carlos Silva', 'Ana Santos', 'Pedro Costa', 'João Ferreira', 'Maria Oliveira', 'Lucas Lima', 'Beatriz Souza', 'Rafael Pereira']
  const cargos = ['Técnico de Suporte', 'Técnico Especialista', 'Coordenador Técnico', 'Analista de Sistemas', 'Engenheiro de Redes']
  const especialidades = ['Redes', 'Hardware', 'Software', 'Segurança', 'Cloud', 'Banco de Dados', 'DevOps', 'Suporte']
  const niveis = ['junior', 'pleno', 'senior', 'especialista']
  const statuses = ['ativo', 'inativo', 'ferias', 'licenca']
  const disponibilidades = ['disponivel', 'ocupado', 'indisponivel']
  const habilidades = ['Python', 'Java', 'SQL', 'AWS', 'Azure', 'Linux', 'Windows', 'Cisco', 'Jira', 'Git']
  const idiomas = ['Português', 'Inglês', 'Espanhol', 'Francês']
  const certificacoesNomes = ['CCNA', 'MCSE', 'AWS Certified', 'Azure Fundamentals', 'ITIL', 'CISSP', 'CompTIA A+', 'Oracle Certified']
  const equipes = ['Equipe 1', 'Equipe 2', 'Equipe 3', 'NOC', 'Field Support']

  const tecnicos: Tecnico[] = []
  const hoje = new Date()

  for (let i = 0; i < 8; i++) {
    const dataContratacao = new Date(hoje)
    dataContratacao.setFullYear(dataContratacao.getFullYear() - Math.floor(Math.random() * 5) - 1)
    
    const nivel = niveis[Math.floor(Math.random() * niveis.length)] as any
    const status = statuses[Math.floor(Math.random() * statuses.length)] as any
    const disponibilidade = disponibilidades[Math.floor(Math.random() * disponibilidades.length)] as any
    
    // Gerar certificações
    const numCertificacoes = Math.floor(Math.random() * 4) + 1
    const certificacoes: Certificacao[] = []
    for (let j = 0; j < numCertificacoes; j++) {
      const dataObtencao = new Date(dataContratacao)
      dataObtencao.setMonth(dataObtencao.getMonth() + Math.floor(Math.random() * 12))
      certificacoes.push({
        id: `cert-${i}-${j}`,
        nome: certificacoesNomes[Math.floor(Math.random() * certificacoesNomes.length)],
        emissor: ['Cisco', 'Microsoft', 'AWS', 'CompTIA', 'Oracle'][Math.floor(Math.random() * 5)],
        dataObtencao: dataObtencao.toISOString(),
        dataValidade: Math.random() > 0.5 ? new Date(dataObtencao.getFullYear() + 3, dataObtencao.getMonth(), dataObtencao.getDate()).toISOString() : undefined,
        codigo: `CERT-${String(Math.random().toString(36).substring(2, 8).toUpperCase())}`
      })
    }

    // Gerar habilidades
    const numHabilidades = Math.floor(Math.random() * 5) + 3
    const habilidadesSelecionadas = []
    const shuffled = [...habilidades].sort(() => 0.5 - Math.random())
    for (let j = 0; j < numHabilidades; j++) {
      if (shuffled[j]) habilidadesSelecionadas.push(shuffled[j])
    }

    // Gerar idiomas
    const numIdiomas = Math.floor(Math.random() * 3) + 1
    const idiomasSelecionados = []
    const shuffledIdiomas = [...idiomas].sort(() => 0.5 - Math.random())
    for (let j = 0; j < numIdiomas; j++) {
      if (shuffledIdiomas[j]) idiomasSelecionados.push(shuffledIdiomas[j])
    }

    // Métricas
    const chamadosConcluidos = Math.floor(Math.random() * 50) + 10
    const chamadosEmAndamento = Math.floor(Math.random() * 5)
    const chamadosPendentes = Math.floor(Math.random() * 3)
    const tempoMedio = Number((Math.random() * 4 + 1).toFixed(1))
    const taxaSucesso = Math.floor(Math.random() * 20) + 75
    const avaliacaoMedia = Number((Math.random() * 1.5 + 3.5).toFixed(1))
    const cargaAtual = chamadosEmAndamento + Math.floor(Math.random() * 2)

    tecnicos.push({
      id: `tec-${String(i + 1).padStart(4, '0')}`,
      codigo: `UONDO-TEC-${String(i + 1).padStart(4, '0')}`,
      nome: nomes[i % nomes.length],
      email: `${nomes[i % nomes.length].toLowerCase().replace(' ', '.')}@uondo.ao`,
      telefone: `+244 9${Math.floor(Math.random() * 100000000 + 100000000)}`,
      cargo: cargos[Math.floor(Math.random() * cargos.length)],
      especialidade: especialidades[Math.floor(Math.random() * especialidades.length)],
      especialidades: [especialidades[Math.floor(Math.random() * especialidades.length)], especialidades[Math.floor(Math.random() * especialidades.length)]],
      nivel,
      status,
      dataContratacao: dataContratacao.toISOString(),
      dataNascimento: new Date(hoje.getFullYear() - Math.floor(Math.random() * 30) - 20, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString(),
      genero: ['Masculino', 'Feminino'][Math.floor(Math.random() * 2)],
      endereco: `Rua ${Math.floor(Math.random() * 1000)}, ${Math.floor(Math.random() * 100)}`,
      cidade: ['Luanda', 'Benguela', 'Huíla', 'Cabinda', 'Malange'][Math.floor(Math.random() * 5)],
      estado: ['Luanda', 'Benguela', 'Huíla', 'Cabinda', 'Malange'][Math.floor(Math.random() * 5)],
      cep: `${String(Math.floor(Math.random() * 10000)).padStart(4, '0')}-${String(Math.floor(Math.random() * 100)).padStart(2, '0')}`,
      biografia: `Técnico especializado em ${especialidades[Math.floor(Math.random() * especialidades.length)]} com ${Math.floor(Math.random() * 10) + 2} anos de experiência.`,
      certificacoes,
      habilidades: habilidadesSelecionadas,
      idiomas: idiomasSelecionados,
      chamadosConcluidos,
      chamadosEmAndamento,
      chamadosPendentes,
      tempoMedio,
      taxaSucesso,
      avaliacaoMedia,
      cargaAtual,
      capacidadeMaxima: Math.floor(Math.random() * 3) + 5,
      disponibilidade,
      ultimoAtendimento: Math.random() > 0.3 ? new Date(hoje.getTime() - Math.random() * 86400000 * 7).toISOString() : undefined,
      historico: [
        {
          id: `hist-${i}-1`,
          data: dataContratacao.toISOString(),
          acao: 'Contratação',
          descricao: `Técnico ${nomes[i % nomes.length]} contratado`,
          usuario: 'RH'
        }
      ],
      metricas: {
        produtividade: Math.floor(Math.random() * 30) + 70,
        eficiencia: Math.floor(Math.random() * 30) + 70,
        qualidade: Math.floor(Math.random() * 20) + 80,
        pontualidade: Math.floor(Math.random() * 20) + 80,
        satisfacao: avaliacaoMedia,
        ticketsPorDia: Number((Math.random() * 4 + 1).toFixed(1)),
        tempoMedioResolucao: tempoMedio,
        slaCumprido: Math.floor(Math.random() * 20) + 80,
        reaberturas: Math.floor(Math.random() * 5)
      },
      equipe: equipes[Math.floor(Math.random() * equipes.length)],
      supervisor: Math.random() > 0.5 ? 'Coordenação Técnica' : undefined,
      observacoes: Math.random() > 0.5 ? 'Técnico com bom desempenho e alta satisfação dos clientes.' : 'Em processo de desenvolvimento de novas habilidades.',
      tags: [
        especialidades[Math.floor(Math.random() * especialidades.length)],
        habilidades[Math.floor(Math.random() * habilidades.length)]
      ]
    })
  }

  return tecnicos
}

const TECNICOS_MOCK = GERAR_TECNICOS_MOCK()

// ==================== COMPONENTES ====================

// Badge de Status
const StatusTecnicoBadge = ({ status }: { status: string }) => {
  const configs = {
    ativo: { label: '🟢 Ativo', cor: 'bg-green-500/15 text-green-800 ring-green-500/20' },
    inativo: { label: '🔴 Inativo', cor: 'bg-red-500/15 text-red-800 ring-red-500/20' },
    ferias: { label: '🌴 Férias', cor: 'bg-amber-500/15 text-amber-800 ring-amber-500/20' },
    licenca: { label: '📋 Licença', cor: 'bg-purple-500/15 text-purple-800 ring-purple-500/20' }
  }

  const config = configs[status as keyof typeof configs] || configs.ativo

  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ${config.cor}`}>
      {config.label}
    </span>
  )
}

// Badge de Nível
const NivelBadge = ({ nivel }: { nivel: string }) => {
  const configs = {
    junior: { label: 'Junior', cor: 'bg-blue-100 text-blue-800' },
    pleno: { label: 'Pleno', cor: 'bg-cyan-100 text-cyan-800' },
    senior: { label: 'Senior', cor: 'bg-purple-100 text-purple-800' },
    especialista: { label: 'Especialista', cor: 'bg-amber-100 text-amber-800' }
  }

  const config = configs[nivel as keyof typeof configs] || configs.junior

  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ${config.cor}`}>
      {config.label}
    </span>
  )
}

// Badge de Disponibilidade
const DisponibilidadeBadge = ({ disponibilidade }: { disponibilidade: string }) => {
  const configs = {
    disponivel: { label: '✅ Disponível', cor: 'bg-green-100 text-green-800' },
    ocupado: { label: '⏳ Ocupado', cor: 'bg-amber-100 text-amber-800' },
    indisponivel: { label: '❌ Indisponível', cor: 'bg-red-100 text-red-800' }
  }

  const config = configs[disponibilidade as keyof typeof configs] || configs.disponivel

  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ${config.cor}`}>
      {config.label}
    </span>
  )
}

// Estrelas de Avaliação
const EstrelasAvaliacao = ({ nota, size = 'sm' }: { nota: number; size?: 'sm' | 'md' | 'lg' }) => {
  const sizes = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-5 w-5'
  }

  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <StarIcon
          key={i}
          className={`${sizes[size]} ${i < Math.round(nota) ? 'text-amber-400 fill-amber-400' : 'text-gray-300'}`}
        />
      ))}
      <span className="ml-1 text-xs text-muted">({nota.toFixed(1)})</span>
    </div>
  )
}

// Barra de Progresso
const ProgressBar = ({ value, label, color = 'brand' }: { value: number; label?: string; color?: string }) => {
  const colors = {
    brand: 'bg-brand-500',
    green: 'bg-green-500',
    amber: 'bg-amber-500',
    red: 'bg-red-500',
    blue: 'bg-blue-500'
  }

  return (
    <div className="w-full">
      {label && (
        <div className="flex items-center justify-between text-xs text-muted">
          <span>{label}</span>
          <span>{value}%</span>
        </div>
      )}
      <div className="mt-1 h-1.5 w-full rounded-full bg-brand-100">
        <div
          className={`h-full rounded-full transition-all duration-500 ${colors[color as keyof typeof colors] || colors.brand}`}
          style={{ width: `${Math.min(value, 100)}%` }}
        />
      </div>
    </div>
  )
}

// Modal de Criação/Edição
const ModalTecnico = ({
  isOpen,
  onClose,
  tecnico,
  onSave
}: {
  isOpen: boolean
  onClose: () => void
  tecnico?: Tecnico
  onSave: (data: Partial<Tecnico>) => void
}) => {
  const [formData, setFormData] = useState<Partial<Tecnico>>({
    nome: '',
    email: '',
    telefone: '',
    cargo: '',
    especialidade: '',
    nivel: 'pleno',
    status: 'ativo',
    disponibilidade: 'disponivel',
    habilidades: [],
    idiomas: [],
    observacoes: ''
  })

  const [novaHabilidade, setNovaHabilidade] = useState('')
  const [novoIdioma, setNovoIdioma] = useState('')

  useEffect(() => {
    if (tecnico) {
      setFormData(tecnico)
    }
  }, [tecnico])

  if (!isOpen) return null

  const handleAddHabilidade = () => {
    if (novaHabilidade.trim()) {
      setFormData({
        ...formData,
        habilidades: [...(formData.habilidades || []), novaHabilidade.trim()]
      })
      setNovaHabilidade('')
    }
  }

  const handleRemoveHabilidade = (index: number) => {
    setFormData({
      ...formData,
      habilidades: (formData.habilidades || []).filter((_, i) => i !== index)
    })
  }

  const handleAddIdioma = () => {
    if (novoIdioma.trim()) {
      setFormData({
        ...formData,
        idiomas: [...(formData.idiomas || []), novoIdioma.trim()]
      })
      setNovoIdioma('')
    }
  }

  const handleRemoveIdioma = (index: number) => {
    setFormData({
      ...formData,
      idiomas: (formData.idiomas || []).filter((_, i) => i !== index)
    })
  }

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
            {tecnico ? 'Editar Técnico' : 'Novo Técnico'}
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
          {/* Informações Pessoais */}
          <div className="grid gap-4 md:grid-cols-2">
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
              <label className="block text-sm font-semibold text-ink">Telefone *</label>
              <input
                type="tel"
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                value={formData.telefone || ''}
                onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-ink">Cargo</label>
              <input
                type="text"
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                value={formData.cargo || ''}
                onChange={(e) => setFormData({ ...formData, cargo: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-ink">Especialidade *</label>
              <select
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                value={formData.especialidade || ''}
                onChange={(e) => setFormData({ ...formData, especialidade: e.target.value })}
                required
              >
                <option value="">Selecione...</option>
                <option value="Redes">Redes</option>
                <option value="Hardware">Hardware</option>
                <option value="Software">Software</option>
                <option value="Segurança">Segurança</option>
                <option value="Cloud">Cloud</option>
                <option value="Banco de Dados">Banco de Dados</option>
                <option value="DevOps">DevOps</option>
                <option value="Suporte">Suporte</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-ink">Nível *</label>
              <select
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                value={formData.nivel || 'pleno'}
                onChange={(e) => setFormData({ ...formData, nivel: e.target.value as any })}
                required
              >
                <option value="junior">Junior</option>
                <option value="pleno">Pleno</option>
                <option value="senior">Senior</option>
                <option value="especialista">Especialista</option>
              </select>
            </div>
          </div>

          {/* Status e Disponibilidade */}
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <label className="block text-sm font-semibold text-ink">Status</label>
              <select
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                value={formData.status || 'ativo'}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
              >
                <option value="ativo">Ativo</option>
                <option value="inativo">Inativo</option>
                <option value="ferias">Férias</option>
                <option value="licenca">Licença</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-ink">Disponibilidade</label>
              <select
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                value={formData.disponibilidade || 'disponivel'}
                onChange={(e) => setFormData({ ...formData, disponibilidade: e.target.value as any })}
              >
                <option value="disponivel">Disponível</option>
                <option value="ocupado">Ocupado</option>
                <option value="indisponivel">Indisponível</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-ink">Capacidade Máxima</label>
              <input
                type="number"
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                value={formData.capacidadeMaxima || 5}
                onChange={(e) => setFormData({ ...formData, capacidadeMaxima: parseInt(e.target.value) || 5 })}
                min="1"
                max="20"
              />
            </div>
          </div>

          {/* Habilidades */}
          <div>
            <label className="block text-sm font-semibold text-ink">Habilidades</label>
            <div className="mt-1 flex gap-2">
              <input
                type="text"
                className="flex-1 rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                placeholder="Adicionar habilidade..."
                value={novaHabilidade}
                onChange={(e) => setNovaHabilidade(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    handleAddHabilidade()
                  }
                }}
              />
              <button
                type="button"
                onClick={handleAddHabilidade}
                className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
              >
                Adicionar
              </button>
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {(formData.habilidades || []).map((habilidade, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-1 rounded-full bg-brand-100 px-3 py-1 text-sm text-brand-700"
                >
                  {habilidade}
                  <button
                    type="button"
                    onClick={() => handleRemoveHabilidade(index)}
                    className="text-brand-500 hover:text-brand-700"
                  >
                    <XMarkIcon className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Idiomas */}
          <div>
            <label className="block text-sm font-semibold text-ink">Idiomas</label>
            <div className="mt-1 flex gap-2">
              <input
                type="text"
                className="flex-1 rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                placeholder="Adicionar idioma..."
                value={novoIdioma}
                onChange={(e) => setNovoIdioma(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    handleAddIdioma()
                  }
                }}
              />
              <button
                type="button"
                onClick={handleAddIdioma}
                className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
              >
                Adicionar
              </button>
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {(formData.idiomas || []).map((idioma, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700"
                >
                  {idioma}
                  <button
                    type="button"
                    onClick={() => handleRemoveIdioma(index)}
                    className="text-blue-500 hover:text-blue-700"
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
              placeholder="Observações sobre o técnico..."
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
              {tecnico ? 'Salvar Alterações' : 'Criar Técnico'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}

// Modal de Detalhes do Técnico
const DetalhesTecnicoModal = ({
  tecnico,
  onClose,
  onEdit,
  onDelete
}: {
  tecnico: Tecnico | null
  onClose: () => void
  onEdit: (tecnico: Tecnico) => void
  onDelete: (id: string) => void
}) => {
  if (!tecnico) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl bg-white p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between border-b border-line pb-4">
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <h2 className="font-display text-xl font-bold text-ink">{tecnico.nome}</h2>
              <StatusTecnicoBadge status={tecnico.status} />
              <NivelBadge nivel={tecnico.nivel} />
            </div>
            <p className="mt-1 text-sm text-muted">{tecnico.codigo}</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-muted hover:bg-brand-50 hover:text-ink"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        <div className="mt-4 space-y-6">
          {/* Informações Pessoais */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Email</p>
              <p className="mt-1 text-sm text-ink flex items-center gap-1">
                <EnvelopeIcon className="h-4 w-4 text-muted" />
                {tecnico.email}
              </p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Telefone</p>
              <p className="mt-1 text-sm text-ink flex items-center gap-1">
                <PhoneIcon className="h-4 w-4 text-muted" />
                {tecnico.telefone}
              </p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Cargo</p>
              <p className="mt-1 text-sm text-ink">{tecnico.cargo}</p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Especialidade</p>
              <p className="mt-1 text-sm text-ink">{tecnico.especialidade}</p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Disponibilidade</p>
              <div className="mt-1">
                <DisponibilidadeBadge disponibilidade={tecnico.disponibilidade} />
              </div>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Data Contratação</p>
              <p className="mt-1 text-sm text-ink">{new Date(tecnico.dataContratacao).toLocaleDateString('pt-PT')}</p>
            </div>
          </div>

          {/* Métricas de Performance */}
          <div className="border-t border-line pt-4">
            <h3 className="text-sm font-semibold text-ink">Métricas de Performance</h3>
            <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-lg border border-line p-3 text-center">
                <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Concluídos</p>
                <p className="mt-1 text-2xl font-bold text-ink">{tecnico.chamadosConcluidos}</p>
              </div>
              <div className="rounded-lg border border-line p-3 text-center">
                <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Em Andamento</p>
                <p className="mt-1 text-2xl font-bold text-ink">{tecnico.chamadosEmAndamento}</p>
              </div>
              <div className="rounded-lg border border-line p-3 text-center">
                <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Taxa Sucesso</p>
                <p className="mt-1 text-2xl font-bold text-ink">{tecnico.taxaSucesso}%</p>
              </div>
              <div className="rounded-lg border border-line p-3 text-center">
                <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Avaliação</p>
                <div className="mt-1 flex justify-center">
                  <EstrelasAvaliacao nota={tecnico.avaliacaoMedia} size="md" />
                </div>
              </div>
            </div>
          </div>

          {/* Métricas Detalhadas */}
          <div className="border-t border-line pt-4">
            <h3 className="text-sm font-semibold text-ink">Métricas Detalhadas</h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <ProgressBar value={tecnico.metricas.produtividade} label="Produtividade" />
              <ProgressBar value={tecnico.metricas.eficiencia} label="Eficiência" />
              <ProgressBar value={tecnico.metricas.qualidade} label="Qualidade" color="green" />
              <ProgressBar value={tecnico.metricas.pontualidade} label="Pontualidade" color="blue" />
              <ProgressBar value={tecnico.metricas.slaCumprido} label="SLA Cumprido" color="amber" />
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted">Tickets/Dia</span>
                <span className="font-semibold text-ink">{tecnico.metricas.ticketsPorDia}</span>
              </div>
            </div>
          </div>

          {/* Habilidades e Idiomas */}
          <div className="border-t border-line pt-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <h4 className="text-sm font-semibold text-ink">Habilidades</h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {tecnico.habilidades.map(habilidade => (
                    <span key={habilidade} className="rounded-full bg-brand-100 px-3 py-1 text-sm text-brand-700">
                      {habilidade}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-ink">Idiomas</h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {tecnico.idiomas.map(idioma => (
                    <span key={idioma} className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700">
                      {idioma}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Certificações */}
          {tecnico.certificacoes.length > 0 && (
            <div className="border-t border-line pt-4">
              <h4 className="text-sm font-semibold text-ink">Certificações</h4>
              <div className="mt-2 space-y-2">
                {tecnico.certificacoes.map(cert => (
                  <div key={cert.id} className="rounded-lg border border-line p-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-semibold text-ink">{cert.nome}</p>
                        <p className="text-sm text-muted">{cert.emissor}</p>
                      </div>
                      <div className="text-right text-xs text-muted">
                        <p>Obtenção: {new Date(cert.dataObtencao).toLocaleDateString('pt-PT')}</p>
                        {cert.dataValidade && (
                          <p>Validade: {new Date(cert.dataValidade).toLocaleDateString('pt-PT')}</p>
                        )}
                      </div>
                    </div>
                    {cert.codigo && (
                      <p className="mt-1 text-xs text-muted">Código: {cert.codigo}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Observações */}
          {tecnico.observacoes && (
            <div className="border-t border-line pt-4">
              <h4 className="text-sm font-semibold text-ink">Observações</h4>
              <p className="mt-1 text-sm text-ink">{tecnico.observacoes}</p>
            </div>
          )}

          {/* Tags */}
          {tecnico.tags.length > 0 && (
            <div className="border-t border-line pt-4">
              <div className="flex flex-wrap gap-2">
                {tecnico.tags.map(tag => (
                  <span key={tag} className="rounded-full bg-purple-100 px-3 py-1 text-xs text-purple-700">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Ações */}
          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-line pt-4">
            <button
              onClick={() => {
                if (confirm('Tem certeza que deseja excluir este técnico?')) {
                  onDelete(tecnico.id)
                  onClose()
                }
              }}
              className="text-sm text-red-600 hover:text-red-800"
            >
              <TrashIcon className="mr-1 inline h-4 w-4" />
              Excluir
            </button>
            <button
              onClick={() => {
                onEdit(tecnico)
                onClose()
              }}
              className="rounded-lg border border-line px-4 py-2 text-sm font-semibold text-ink hover:bg-brand-50"
            >
              <PencilIcon className="mr-1 inline h-4 w-4" />
              Editar
            </button>
            <button
              onClick={onClose}
              className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white shadow-lift hover:bg-brand-700"
            >
              Fechar
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

// ==================== PÁGINA PRINCIPAL ====================
export default function TecnicosPage() {
  const [tecnicos, setTecnicos] = useState<Tecnico[]>(TECNICOS_MOCK)
  const [filtros, setFiltros] = useState<FiltrosTecnico>({
    status: [],
    nivel: [],
    especialidade: [],
    disponibilidade: [],
    equipe: [],
    busca: ''
  })
  const [filtrosAbertos, setFiltrosAbertos] = useState(false)
  const [modalAberto, setModalAberto] = useState(false)
  const [tecnicoSelecionado, setTecnicoSelecionado] = useState<Tecnico | undefined>()
  const [detalhesTecnico, setDetalhesTecnico] = useState<Tecnico | null>(null)
  const [ordenacao, setOrdenacao] = useState<{ campo: keyof Tecnico; direcao: 'asc' | 'desc' }>({
    campo: 'nome',
    direcao: 'asc'
  })
  const [viewMode, setViewMode] = useState<'cards' | 'lista'>('cards')

  // Filtragem e ordenação
  const tecnicosFiltrados = useMemo(() => {
    let resultado = [...tecnicos]

    // Busca
    if (filtros.busca) {
      const busca = filtros.busca.toLowerCase()
      resultado = resultado.filter(t =>
        t.nome.toLowerCase().includes(busca) ||
        t.email.toLowerCase().includes(busca) ||
        t.cargo.toLowerCase().includes(busca) ||
        t.especialidade.toLowerCase().includes(busca) ||
        t.codigo.toLowerCase().includes(busca)
      )
    }

    // Filtros
    if (filtros.status.length > 0) {
      resultado = resultado.filter(t => filtros.status.includes(t.status))
    }
    if (filtros.nivel.length > 0) {
      resultado = resultado.filter(t => filtros.nivel.includes(t.nivel))
    }
    if (filtros.especialidade.length > 0) {
      resultado = resultado.filter(t => filtros.especialidade.includes(t.especialidade))
    }
    if (filtros.disponibilidade.length > 0) {
      resultado = resultado.filter(t => filtros.disponibilidade.includes(t.disponibilidade))
    }
    if (filtros.equipe.length > 0) {
      resultado = resultado.filter(t => filtros.equipe.includes(t.equipe || ''))
    }

    // Ordenação
    resultado.sort((a, b) => {
      const aVal = a[ordenacao.campo] || ''
      const bVal = b[ordenacao.campo] || ''
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return ordenacao.direcao === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal)
      }
      if (aVal < bVal) return ordenacao.direcao === 'asc' ? -1 : 1
      if (aVal > bVal) return ordenacao.direcao === 'asc' ? 1 : -1
      return 0
    })

    return resultado
  }, [tecnicos, filtros, ordenacao])

  // Estatísticas
  const stats = useMemo(() => {
    const total = tecnicos.length
    const ativos = tecnicos.filter(t => t.status === 'ativo').length
    const ocupados = tecnicos.filter(t => t.disponibilidade === 'ocupado').length
    const disponiveis = tecnicos.filter(t => t.disponibilidade === 'disponivel').length
    const avaliacaoMedia = tecnicos
      .reduce((acc, t) => acc + t.avaliacaoMedia, 0) / total

    return { total, ativos, ocupados, disponiveis, avaliacaoMedia }
  }, [tecnicos])

  // Handlers
  const handleSaveTecnico = (data: Partial<Tecnico>) => {
    if (tecnicoSelecionado) {
      // Editar
      setTecnicos(tecnicos.map(t =>
        t.id === tecnicoSelecionado.id
          ? { ...t, ...data }
          : t
      ))
    } else {
      // Criar novo
      const novoTecnico: Tecnico = {
        id: `tec-${String(tecnicos.length + 1).padStart(4, '0')}`,
        codigo: `UONDO-TEC-${String(tecnicos.length + 1).padStart(4, '0')}`,
        nome: data.nome || '',
        email: data.email || '',
        telefone: data.telefone || '',
        cargo: data.cargo || '',
        especialidade: data.especialidade || '',
        especialidades: [data.especialidade || ''],
        nivel: data.nivel as any || 'pleno',
        status: data.status as any || 'ativo',
        dataContratacao: new Date().toISOString(),
        certificacoes: [],
        habilidades: data.habilidades || [],
        idiomas: data.idiomas || [],
        chamadosConcluidos: 0,
        chamadosEmAndamento: 0,
        chamadosPendentes: 0,
        tempoMedio: 0,
        taxaSucesso: 0,
        avaliacaoMedia: 0,
        cargaAtual: 0,
        capacidadeMaxima: data.capacidadeMaxima || 5,
        disponibilidade: data.disponibilidade as any || 'disponivel',
        historico: [{
          id: `hist-${Date.now()}`,
          data: new Date().toISOString(),
          acao: 'Criação',
          descricao: `Técnico ${data.nome} criado`,
          usuario: 'Sistema'
        }],
        metricas: {
          produtividade: 0,
          eficiencia: 0,
          qualidade: 0,
          pontualidade: 0,
          satisfacao: 0,
          ticketsPorDia: 0,
          tempoMedioResolucao: 0,
          slaCumprido: 0,
          reaberturas: 0
        },
        observacoes: data.observacoes || '',
        tags: []
      }
      setTecnicos([novoTecnico, ...tecnicos])
    }
    setModalAberto(false)
    setTecnicoSelecionado(undefined)
  }

  const handleDeleteTecnico = (id: string) => {
    if (confirm('Tem certeza que deseja excluir este técnico?')) {
      setTecnicos(tecnicos.filter(t => t.id !== id))
    }
  }

  const handleEditTecnico = (tecnico: Tecnico) => {
    setTecnicoSelecionado(tecnico)
    setModalAberto(true)
  }

  // Opções para filtros
  const opcoesStatus = Array.from(new Set(tecnicos.map(t => t.status)))
  const opcoesNivel = Array.from(new Set(tecnicos.map(t => t.nivel)))
  const opcoesEspecialidade = Array.from(new Set(tecnicos.map(t => t.especialidade)))
  const opcoesDisponibilidade = Array.from(new Set(tecnicos.map(t => t.disponibilidade)))
  const opcoesEquipe = Array.from(new Set(tecnicos.map(t => t.equipe).filter(Boolean)))

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink">
            Técnicos
          </h1>
          <p className="mt-1 text-muted">
            Gestão da equipe técnica e performance
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setViewMode(viewMode === 'cards' ? 'lista' : 'cards')}
            className="flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-sm text-ink hover:bg-brand-50"
          >
            {viewMode === 'cards' ? (
              <>
                <DocumentTextIcon className="h-4 w-4" />
                Lista
              </>
            ) : (
              <>
                <UserGroupIcon className="h-4 w-4" />
                Cards
              </>
            )}
          </button>
          <button
            onClick={() => {
              setTecnicoSelecionado(undefined)
              setModalAberto(true)
            }}
            className="flex items-center gap-2 rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-white shadow-lift transition-all hover:bg-brand-700"
          >
            <UserPlusIcon className="h-5 w-5" />
            Novo Técnico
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
          <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Ativos</p>
          <strong className="mt-1 block text-2xl text-green-600">{stats.ativos}</strong>
        </div>
        <div className="rounded-lg border border-line bg-white/75 p-4 shadow-soft">
          <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Disponíveis</p>
          <strong className="mt-1 block text-2xl text-blue-600">{stats.disponiveis}</strong>
        </div>
        <div className="rounded-lg border border-line bg-white/75 p-4 shadow-soft">
          <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Ocupados</p>
          <strong className="mt-1 block text-2xl text-amber-600">{stats.ocupados}</strong>
        </div>
        <div className="rounded-lg border border-line bg-white/75 p-4 shadow-soft">
          <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Avaliação Média</p>
          <div className="mt-1">
            <EstrelasAvaliacao nota={stats.avaliacaoMedia} size="md" />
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
                placeholder="Buscar por nome, email, cargo..."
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
              nivel: [],
              especialidade: [],
              disponibilidade: [],
              equipe: [],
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
                    <StatusTecnicoBadge status={status} />
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-[0.10em] text-muted">Nível</label>
              <div className="mt-2 space-y-1 max-h-32 overflow-y-auto">
                {opcoesNivel.map(nivel => (
                  <label key={nivel} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={filtros.nivel.includes(nivel)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFiltros({ ...filtros, nivel: [...filtros.nivel, nivel] })
                        } else {
                          setFiltros({ ...filtros, nivel: filtros.nivel.filter(n => n !== nivel) })
                        }
                      }}
                      className="rounded border-line text-brand-500 focus:ring-brand-500"
                    />
                    <NivelBadge nivel={nivel} />
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-[0.10em] text-muted">Especialidade</label>
              <div className="mt-2 space-y-1 max-h-32 overflow-y-auto">
                {opcoesEspecialidade.map(especialidade => (
                  <label key={especialidade} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={filtros.especialidade.includes(especialidade)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFiltros({ ...filtros, especialidade: [...filtros.especialidade, especialidade] })
                        } else {
                          setFiltros({ ...filtros, especialidade: filtros.especialidade.filter(e => e !== especialidade) })
                        }
                      }}
                      className="rounded border-line text-brand-500 focus:ring-brand-500"
                    />
                    {especialidade}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-[0.10em] text-muted">Disponibilidade</label>
              <div className="mt-2 space-y-1 max-h-32 overflow-y-auto">
                {opcoesDisponibilidade.map(disp => (
                  <label key={disp} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={filtros.disponibilidade.includes(disp)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFiltros({ ...filtros, disponibilidade: [...filtros.disponibilidade, disp] })
                        } else {
                          setFiltros({ ...filtros, disponibilidade: filtros.disponibilidade.filter(d => d !== disp) })
                        }
                      }}
                      className="rounded border-line text-brand-500 focus:ring-brand-500"
                    />
                    <DisponibilidadeBadge disponibilidade={disp} />
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-[0.10em] text-muted">Equipe</label>
              <div className="mt-2 space-y-1 max-h-32 overflow-y-auto">
                {opcoesEquipe.map(equipe => (
                  <label key={equipe} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={filtros.equipe.includes(equipe)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFiltros({ ...filtros, equipe: [...filtros.equipe, equipe] })
                        } else {
                          setFiltros({ ...filtros, equipe: filtros.equipe.filter(e => e !== equipe) })
                        }
                      }}
                      className="rounded border-line text-brand-500 focus:ring-brand-500"
                    />
                    {equipe}
                  </label>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Modo Cards */}
      {viewMode === 'cards' ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {tecnicosFiltrados.map((tecnico, index) => (
            <motion.div
              key={tecnico.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -4 }}
              className="cursor-pointer rounded-lg border border-line bg-white/75 p-4 shadow-soft transition-all hover:shadow-lift"
              onClick={() => setDetalhesTecnico(tecnico)}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-500 text-lg font-bold text-white">
                    {tecnico.nome.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink">{tecnico.nome}</h3>
                    <p className="text-xs text-muted">{tecnico.cargo}</p>
                  </div>
                </div>
                <StatusTecnicoBadge status={tecnico.status} />
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                <NivelBadge nivel={tecnico.nivel} />
                <DisponibilidadeBadge disponibilidade={tecnico.disponibilidade} />
                <span className="rounded-full bg-brand-100 px-2 py-0.5 text-xs text-brand-700">
                  {tecnico.especialidade}
                </span>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                <div className="rounded border border-line p-1">
                  <p className="text-xs text-muted">Concluídos</p>
                  <p className="font-bold text-ink">{tecnico.chamadosConcluidos}</p>
                </div>
                <div className="rounded border border-line p-1">
                  <p className="text-xs text-muted">Em Andamento</p>
                  <p className="font-bold text-ink">{tecnico.chamadosEmAndamento}</p>
                </div>
                <div className="rounded border border-line p-1">
                  <p className="text-xs text-muted">Avaliação</p>
                  <EstrelasAvaliacao nota={tecnico.avaliacaoMedia} size="sm" />
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-line pt-2 text-xs text-muted">
                <span>{tecnico.equipe || 'Sem equipe'}</span>
                <span>{tecnico.tempoMedio}h médio</span>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        // Modo Lista
        <div className="overflow-hidden rounded-lg border border-line bg-white/75 shadow-soft">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-line bg-brand-50/70">
                  {[
                    { campo: 'nome', label: 'Técnico' },
                    { campo: 'cargo', label: 'Cargo' },
                    { campo: 'especialidade', label: 'Especialidade' },
                    { campo: 'nivel', label: 'Nível' },
                    { campo: 'status', label: 'Status' },
                    { campo: 'disponibilidade', label: 'Disponibilidade' },
                    { campo: 'chamadosConcluidos', label: 'Concluídos' },
                    { campo: 'avaliacaoMedia', label: 'Avaliação' },
                    { campo: 'acoes', label: 'Ações' },
                  ].map(({ campo, label }) => (
                    <th
                      key={campo}
                      onClick={() => {
                        if (campo !== 'acoes') {
                          setOrdenacao({
                            campo: campo as keyof Tecnico,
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
                {tecnicosFiltrados.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="px-4 py-8 text-center text-muted">
                      Nenhum técnico encontrado
                    </td>
                  </tr>
                ) : (
                  tecnicosFiltrados.map((tecnico, index) => (
                    <motion.tr
                      key={tecnico.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.03 }}
                      whileHover={{ backgroundColor: 'rgba(111, 131, 115, 0.04)' }}
                      className="transition-colors cursor-pointer"
                      onClick={() => setDetalhesTecnico(tecnico)}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-500 text-xs font-bold text-white">
                            {tecnico.nome.charAt(0)}
                          </div>
                          <div>
                            <p className="font-medium text-ink">{tecnico.nome}</p>
                            <p className="text-xs text-muted">{tecnico.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-sm text-ink">{tecnico.cargo}</p>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-sm text-muted">{tecnico.especialidade}</p>
                      </td>
                      <td className="px-4 py-3">
                        <NivelBadge nivel={tecnico.nivel} />
                      </td>
                      <td className="px-4 py-3">
                        <StatusTecnicoBadge status={tecnico.status} />
                      </td>
                      <td className="px-4 py-3">
                        <DisponibilidadeBadge disponibilidade={tecnico.disponibilidade} />
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-sm font-medium text-ink">{tecnico.chamadosConcluidos}</p>
                      </td>
                      <td className="px-4 py-3">
                        <EstrelasAvaliacao nota={tecnico.avaliacaoMedia} size="sm" />
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              setDetalhesTecnico(tecnico)
                            }}
                            className="rounded-full p-1.5 text-muted hover:bg-brand-50 hover:text-ink"
                            title="Visualizar"
                          >
                            <EyeIcon className="h-4 w-4" />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              handleEditTecnico(tecnico)
                            }}
                            className="rounded-full p-1.5 text-muted hover:bg-brand-50 hover:text-ink"
                            title="Editar"
                          >
                            <PencilIcon className="h-4 w-4" />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              if (confirm('Tem certeza que deseja excluir este técnico?')) {
                                handleDeleteTecnico(tecnico.id)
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
              Mostrando {tecnicosFiltrados.length} de {tecnicos.length} técnicos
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
      <ModalTecnico
        isOpen={modalAberto}
        onClose={() => {
          setModalAberto(false)
          setTecnicoSelecionado(undefined)
        }}
        tecnico={tecnicoSelecionado}
        onSave={handleSaveTecnico}
      />

      <DetalhesTecnicoModal
        tecnico={detalhesTecnico}
        onClose={() => setDetalhesTecnico(null)}
        onEdit={handleEditTecnico}
        onDelete={handleDeleteTecnico}
      />
    </div>
  )
}