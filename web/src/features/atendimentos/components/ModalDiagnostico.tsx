import { useState } from "react"
import { ModalLayout } from "@/layouts/public/ModalLayout";
import type { AtendimentoAll } from "../api/type";
import { AtendimentoAcesso } from "./AtendimentoAcesso"
import { AnexosDoChamado } from "./AnexosDoChamado"

interface ModalDiagnosticoProps {
  isOpen: boolean
  onClose: () => void
  atendimento: AtendimentoAll
  onSave: (form: HTMLFormElement, id?: string) => Promise<any>
  onSaved?: () => void
}

const dataInput = (d?: string | null) => {
  if (!d) return ""
  const iso = new Date(d).toISOString().slice(0, 10)
  return iso || ""
}

export const ModalDiagnostico = ({ isOpen, onClose, atendimento, onSave, onSaved }: ModalDiagnosticoProps) => {
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  if (!isOpen) return null

  const pendente = !atendimento.diagnostico || atendimento.diagnostico === "por definir"

  return (
    <ModalLayout show={isOpen} onClose={onClose} title={`${pendente ? "Diagnosticar" : "Editar diagnóstico"} - ${atendimento.chamado}`}>
      <form
        className="space-y-4"
        onSubmit={async (e) => {
          e.preventDefault()
          setSubmitError(null)
          setSubmitting(true)
          try {
            const r = await onSave(e.currentTarget as HTMLFormElement, atendimento.id)
            if (r !== undefined) onSaved?.()
          } catch (err) {
            setSubmitError(err instanceof Error ? err.message : "Falha ao gravar")
          } finally {
            setSubmitting(false)
          }
        }}
      >
        <AtendimentoAcesso atendimento={atendimento} />
        <AnexosDoChamado chamadoId={atendimento.chamadoId} />
        <div>
          <label className="mb-1 block text-sm font-semibold text-ink">Diagnóstico</label>
          <textarea
            name="diagnostico"
            defaultValue={pendente ? "" : atendimento.diagnostico}
            placeholder="Descreva o diagnóstico técnico"
            required
            rows={4}
            className="w-full rounded-lg border border-line bg-white px-3 py-2 text-sm outline-none focus:border-brand-500"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-semibold text-ink">Observações técnicas</label>
          <textarea
            name="observacoesTecnicas"
            defaultValue={atendimento.observacoesTecnicas ?? ""}
            placeholder="Observações (opcional)"
            rows={3}
            className="w-full rounded-lg border border-line bg-white px-3 py-2 text-sm outline-none focus:border-brand-500"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-semibold text-ink">Data de fim (opcional)</label>
          <input
            type="date"
            name="dataFim"
            defaultValue={dataInput(atendimento.dataFim)}
            className="w-full rounded-lg border border-line bg-white px-3 py-2 text-sm outline-none focus:border-brand-500"
          />
        </div>
        {submitError && (
          <p className="rounded-md bg-red-50 px-3 py-2 text-xs text-red-600">{submitError}</p>
        )}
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
            disabled={submitting}
            className="rounded-lg bg-brand-500 px-6 py-2 text-sm font-semibold text-white shadow-lift hover:bg-brand-700 disabled:opacity-60"
          >
            {submitting ? "A gravar..." : "Gravar diagnóstico"}
          </button>
        </div>
      </form>
    </ModalLayout>
  )
}
