import { ChevronUpIcon, ChevronDownIcon, EyeIcon, PencilIcon, TrashIcon, ClipboardDocumentCheckIcon } from "@heroicons/react/24/outline"
import { motion } from "motion/react"
import { useMemo, useState } from "react"
import { ModalLayout } from "@/layouts/public/ModalLayout";
import type { AtendimentoAll } from "../api/type"
import { ModalDiagnostico } from "./ModalDiagnostico"
import { isPendente } from "./StatsAtendimento"
import { ModalidadeBadge } from "./ModalidadeBadge"
import { AtendimentoAcesso } from "./AtendimentoAcesso"
import { AnexosDoChamado } from "./AnexosDoChamado"
import type { TableAtendimentosProps } from "./props.type"

export const TableAtendimentos = ({ atendimentos, filtros, setFiltros, content, type, functions, onChanged }: TableAtendimentosProps) => {
    const [ordenacao, setOrdenacao] = useState<{ campo: keyof AtendimentoAll; direcao: 'asc' | 'desc' }>({
        campo: 'dataInicio',
        direcao: 'desc'
    })
    const { handleSaveDiagnostico, handleDelete } = functions;
    const [modalAberto, setModalAberto] = useState(false)
    const [diagnosticando, setDiagnosticando] = useState<AtendimentoAll | undefined>()
    const [visualizando, setVisualizando] = useState<AtendimentoAll | null>(null)

    const lista = useMemo(() => {
      let resultado = [...atendimentos]
      if (filtros.busca) {
          const busca = filtros.busca.toLowerCase()
          resultado = resultado.filter(a =>
            a.chamado.toLowerCase().includes(busca) ||
            a.diagnostico.toLowerCase().includes(busca) ||
            a.tecnicoResponsavel.toLowerCase().includes(busca) ||
            (a.modalidadeExecucao ?? "").toLowerCase().includes(busca)
          )
      }
      resultado.sort((a, b) => {
          const aVal = (a[ordenacao.campo] as unknown as string) || ''
          const bVal = (b[ordenacao.campo] as unknown as string) || ''
          if (aVal < bVal) return ordenacao.direcao === 'asc' ? -1 : 1
          if (aVal > bVal) return ordenacao.direcao === 'asc' ? 1 : -1
          return 0
      })
      return resultado
    }, [atendimentos, filtros, ordenacao])

    const abrirDiagnostico = (a: AtendimentoAll) => {
      setDiagnosticando(a)
      setModalAberto(true)
    }

  return content&&<>
    <div className="rounded-lg border border-line bg-white/75 shadow-soft">
      <div className="border-b border-line px-4 py-3">
        <input
          type="text"
          value={filtros.busca}
          onChange={(e) => setFiltros((f) => ({ ...f, busca: e.target.value }))}
          placeholder="Pesquisar por chamado, diagnóstico, tipo ou técnico…"
          className="w-full rounded-lg border border-line bg-white px-3 py-2 text-sm outline-none focus:border-brand-500"
        />
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-line bg-brand-50/70">
              {content.column&&content.column.map(({ campo, label }) => (
                <th
                  key={campo}
                  onClick={() => {
                    if (campo !== 'acoes') {
                      setOrdenacao({
                        campo: campo as keyof AtendimentoAll,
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
            {lista.length === 0 ? (
              <tr>
                <td colSpan={9} className="px-4 py-8 text-center text-muted">
                  Nenhum atendimento encontrado
                </td>
              </tr>
            ) : (
              lista.map((a, index) => (
                <motion.tr
                  key={a.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.03 }}
                  className="transition-colors"
                >
                  <td className="px-4 py-3">
                    <p className="text-xs text-muted">{a.chamado}</p>
                  </td>
                  <td className="px-4 py-3">
                    {isPendente(a)
                      ? <p className="text-sm italic text-muted">Por diagnosticar</p>
                      : <p className="text-sm text-ink">{a.diagnostico.substring(0, 40)}{a.diagnostico.length > 40 ? "…" : ""}</p>
                    }
                  </td>
                  <td className="px-4 py-3">
                    <ModalidadeBadge modalidade={a.modalidadeExecucao} />
                  </td>
                  {type !== "tecnico" && (
                    <td className="px-4 py-3">
                      <p className="text-sm text-muted">{a.tecnicoResponsavel}</p>
                    </td>
                  )}
                  <td className="px-4 py-3">
                    <p className="text-sm text-muted">
                      {a.dataInicio ? new Date(a.dataInicio).toLocaleDateString('pt-PT') : "—"}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-sm text-muted">
                      {a.dataFim ? new Date(a.dataFim).toLocaleDateString('pt-PT') : "Em curso"}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          setModalAberto(true)
                          setVisualizando(a)
                        }}
                        className="rounded-full p-1.5 text-muted hover:bg-brand-50 hover:text-ink"
                        title="Visualizar"
                      >
                        <EyeIcon className="h-4 w-4" />
                      </button>
                      {content.diagnosticar && (
                        <button
                          type="button"
                          onClick={() => abrirDiagnostico(a)}
                          className="rounded-full p-1.5 text-muted hover:bg-brand-50 hover:text-ink"
                          title="Diagnosticar"
                        >
                          <ClipboardDocumentCheckIcon className="h-4 w-4" />
                        </button>
                      )}
                      {content.editButton && (
                        <button
                          type="button"
                          onClick={() => abrirDiagnostico(a)}
                          className="rounded-full p-1.5 text-muted hover:bg-brand-50 hover:text-ink"
                          title="Editar"
                        >
                          <PencilIcon className="h-4 w-4" />
                        </button>
                      )}
                      {content.removeButton && (
                        <button
                          type="button"
                          onClick={() => handleDelete(a.id)}
                          className="rounded-full p-1.5 text-muted hover:bg-red-50 hover:text-red-600"
                          title="Excluir"
                        >
                          <TrashIcon className="h-4 w-4" />
                        </button>
                      )}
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
          Mostrando {lista.length} de {atendimentos.length} atendimentos
        </p>
      </div>
    </div>
    {diagnosticando && (
      <ModalDiagnostico
        key={diagnosticando.id}
        isOpen={modalAberto && diagnosticando !== undefined}
        onClose={() => {
          setModalAberto(false)
          setDiagnosticando(undefined)
        }}
        atendimento={diagnosticando}
        onSave={handleSaveDiagnostico}
        onSaved={() => {
          setModalAberto(false)
          setDiagnosticando(undefined)
          onChanged?.()
        }}
      />
    )}
    {visualizando && !diagnosticando && (
      <ModalLayout show={modalAberto && visualizando !== null} onClose={() => {
        setModalAberto(false)
        setVisualizando(null)
      }} title={`Atendimento - ${visualizando.chamado}`}>
        <div className="space-y-3 text-sm">
          <AtendimentoAcesso atendimento={visualizando} />
          {type !== "tecnico" && (
            <div>
              <p className="font-semibold text-ink">Técnico</p>
              <p className="text-muted">{visualizando.tecnicoResponsavel}</p>
            </div>
          )}
          <div>
            <p className="font-semibold text-ink">Diagnóstico</p>
            <p className="text-muted">{isPendente(visualizando) ? "Por diagnosticar" : visualizando.diagnostico}</p>
          </div>
          <div>
            <p className="font-semibold text-ink">Observações técnicas</p>
            <p className="text-muted">{visualizando.observacoesTecnicas || "—"}</p>
          </div>
          <AnexosDoChamado chamadoId={visualizando.chamadoId} />
          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="font-semibold text-ink">Início</p>
              <p className="text-muted">{visualizando.dataInicio ? new Date(visualizando.dataInicio).toLocaleDateString('pt-PT') : "—"}</p>
            </div>
            <div>
              <p className="font-semibold text-ink">Fim</p>
              <p className="text-muted">{visualizando.dataFim ? new Date(visualizando.dataFim).toLocaleDateString('pt-PT') : "Em curso"}</p>
            </div>
          </div>
        </div>
      </ModalLayout>
    )}
  </>
}
