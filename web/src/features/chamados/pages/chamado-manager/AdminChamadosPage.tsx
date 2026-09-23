// ChamadosPage.tsx - Tela completa de gestão de chamados
import { motion } from 'motion/react'
import { useState, useEffect, useMemo } from 'react'
import { 
  PlusIcon, 
  XMarkIcon, ChevronDownIcon, ChevronUpIcon,
  ClockIcon, 
  
  PencilIcon, TrashIcon,
  EyeIcon} from '@heroicons/react/24/outline'
import { ModalChamado } from '../../components/chamado-manager/ModalCriarEditar';
import type { Chamado, ChamadoAll, FiltrosChamado, HistoricoEvento } from '../../api/type';
import { chamadoService } from '../../api/chamado.service';
import { StatusBadge } from '../../components/chamado-manager/BadgeStatus';
import { useDefaults } from '../../hooks/useDefaults';
import { BarraBuscaFilter } from '../../components/chamado-manager/BarraBusca';
import { TableChamados } from '../../components/chamado-manager/TableChamados';


// Badge de Status


// Badge de Prioridade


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

  const [chamados,setChamado] = useState<ChamadoAll[]>([])
  const {categorias,defaults,prioridades,servicos,statuses} = useDefaults();
  const [visualizandoChamado, setVisualizandoChamado] = useState<Chamado | null>(null)
  
  useEffect(()=>{
    defaults()
    findAll()
  },[defaults])

  // ==================== DADOS MOCK ====================


  const findAll = async (): Promise<void>=> {
    const chamados=await chamadoService.getAll()
    setChamado(chamados)
 
}

  
  const [modalAberto, setModalAberto] = useState(false)
  

  const [filtros, setFiltros] = useState<FiltrosChamado>({
    status: [],
    prioridade: [],
    servico: [],
    categoria: [],
    responsavel: [],
    busca: ''
  })

  // Filtragem e ordenação


  // Estatísticas dos chamados
  const stats = useMemo(() => {
    const total = chamados.length
    const ativos = chamados.filter(c => c.estado !== 'Concluído').length
    const criticos = chamados.filter(c => c.prioridade === 'Crítica' && c.estado !== 'Concluído').length
    const concluidosHoje = chamados.filter(c => 
      c.estado === 'Concluído' && 
      c.dataConclusao && 
      new Date(c.dataConclusao).toDateString() === new Date().toDateString()
    ).length

    return { total, ativos, criticos, concluidosHoje }
  }, [chamados])

  const handleSaveChamado = (data: Partial<Chamado>) => {
   
     
  }

  const handleDeleteChamado = (id: string) => {
  
  }

  const handleStatusChange = (id: string, novoStatus: string) => {
    setChamados(chamados.map(c => {
      if (c.id === id) {
        const historicoNovo: HistoricoEvento = {
          id: `hist-${Date.now()}`,
          data: new Date().toISOString(),
          autor: 'Sistema',
          evento: 'Mudança de Status',
          descricao: `Status alterado de "${c.estado}" para "${novoStatus}"`,
          dadosAnteriores: { status: c.estado },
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

      <BarraBuscaFilter filtros={filtros} setFiltros={setFiltros} chamados={chamados}  />

      <TableChamados chamados={chamados} filtros={filtros} statuses={statuses} prioridades={prioridades}/>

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
                  <StatusBadge status={visualizandoChamado.status} color={statuses.filter((p)=>p.nome==visualizandoChamado.status).at(0)?.cor??"red"} />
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