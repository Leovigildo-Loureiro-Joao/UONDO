import { ChevronUpIcon, ChevronDownIcon, EyeIcon, PencilIcon, TrashIcon } from "@heroicons/react/24/outline"
import  { motion } from "motion/react"
import { useMemo, useState } from "react"
import type { Chamado } from "../../api/type"
import { StatusBadge } from "./BadgeStatus"
import type { TableProps } from "./props.type"
import { PrioridadeBadge } from "./BadgeProrprietes"

export const TableChamados=({chamados, filtros,statuses,prioridades}:TableProps)=>{
    const [ordenacao, setOrdenacao] = useState<{ campo: keyof Chamado; direcao: 'asc' | 'desc' }>({
        campo: 'dataCriacao',
        direcao: 'desc'
    })
    const chamadosFiltrados = useMemo(() => {
    let resultado = [...chamados]

    // Busca
    if (filtros.busca) {
        const busca = filtros.busca.toLowerCase()
        resultado = resultado.filter(c => 
        c.codigo.toLowerCase().includes(busca) ||
        c.nome.toLowerCase().includes(busca) ||
        c.descricaoProblema.toLowerCase().includes(busca)
        )
    }

    // Filtros
    if (filtros.status.length > 0) {
        resultado = resultado.filter(c => filtros.status.includes(c.estado))
    }
    if (filtros.prioridade.length > 0) {
        resultado = resultado.filter(c => filtros.prioridade.includes(c.prioridade))
    }
    if (filtros.servico.length > 0) {
        resultado = resultado.filter(c => filtros.servico.includes(c.tipoServico))
    }
    if (filtros.categoria.length > 0) {
        resultado = resultado.filter(c => filtros.categoria.includes(c.categoriaProblema))
    }
    if (filtros.responsavel.length > 0) {
        resultado = resultado.filter(c => filtros.responsavel.includes(c.tecnicoResponsavel))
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
    const [chamadoSelecionado, setChamadoSelecionado] = useState<Chamado | undefined>()
    


    return <>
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
                      <p className="font-medium text-ink">{chamado.nome}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm text-muted">{chamado.tipoServico|| 'Indefinido'}</p>
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={chamado.estado} color={statuses.filter((p)=>p.nome==chamado.status).at(0)?.cor??"red"} />
                    </td>
                    <td className="px-4 py-3">
                      <PrioridadeBadge prioridade={chamado.prioridade|| 'Indifinido'} color={prioridades.filter((p)=>p.nome==chamado.prioridade).at(0)?.cor??"red"} />
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm text-muted">{chamado.tecnicoResponsavel || 'Não atribuído'}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm text-muted">
                        {new Date(chamado.dataEnvio).toLocaleDateString('pt-PT')}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm font-semibold text-ink">
                        {chamado.orcamento > 0 ? `Kz ${chamado.orcamento.toLocaleString()}` : '-'}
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
    </>
}