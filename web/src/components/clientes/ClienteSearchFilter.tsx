import { ChevronDownIcon, FunnelIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline"
import type { motion } from "motion/react"
import { useState } from "react"
import type { ClienteProps, ClienteType, FiltrosCliente } from "./cliente.type"



export const ClienteSearchFilter=({clientes}:ClienteProps)=>{
    const [filtrosAbertos, setFiltrosAbertos] = useState(false)
    const [ordenacao, setOrdenacao] = useState<{ campo: keyof ClienteType; direcao: 'asc' | 'desc' }>({
        campo: 'created_at',
        direcao: 'desc'
    })
    const atendimentosFiltrados = useMemo(() => {
    let resultado = [...clientes]
      const [filtros, setFiltros] = useState<FiltrosCliente>({
        status: [],
        last_call: [],
        created_at: [],
        nome: [],
        email: [],
        localizacao: [],
        contacto: [],
        busca: '',
      })

    // Busca
    if (filtros.busca) {
      const busca = filtros.busca.toLowerCase()
      resultado = resultado.filter(a =>
        a.created_at.toLowerCase().includes(busca) ||
        a.last_call.toLowerCase().includes(busca) ||
        a.email.toLowerCase().includes(busca) ||
        a.nome.toLowerCase().includes(busca)||
        a.localizacao.toLowerCase().includes(busca)||
        a.contacto.toLowerCase().includes(busca)||
        a.telefone.toLowerCase().includes(busca)
      )
    }

    // Filtros
    if (filtros.nome.length > 0) {
      resultado = resultado.filter(a => filtros.nome.includes(a.nome))
    }
    if (filtros.status.length > 0) {
      resultado = resultado.filter(a => filtros.status.includes(a.status))
    }
    if (filtros.email.length > 0) {
      resultado = resultado.filter(a => filtros.email.includes(a.email))
    }
    if (filtros.localizacao.length > 0) {
      resultado = resultado.filter(a => filtros.localizacao.includes(a.localizacao))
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

    return <>
    {/* Barra de Busca e Filtros */}
      <div className="rounded-lg border border-line bg-white/75 p-4 shadow-soft">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex-1 min-w-[200px]">
            <div className="relative">
              <MagnifyingGlassIcon  className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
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
    </>
}

function useMemo(arg0: () => any[], arg1: any[]) {
    throw new Error("Function not implemented.")
}
