import { useEffect, useState } from "react"
import { MapPinIcon, VideoCameraIcon } from "@heroicons/react/24/outline"
import { chamadoService } from "@/features/chamados/api/chamado.service"
import type { AtendimentoAll } from "../api/type"
import { ModalidadeBadge } from "./ModalidadeBadge"

const meetKey = (id: string) => `uondo:meet:${id}`

// MVP: sem GPS e sem API do Google.
// Presencial -> link de busca no Google Maps com a localização do chamado.
// Remoto -> link Meet manual (colar/guardar) + atalho para criar novo Meet.
export const AtendimentoAcesso = ({ atendimento }: { atendimento: AtendimentoAll }) => {
  const [localizacao, setLocalizacao] = useState<string | null>(null)
  const [meetLink, setMeetLink] = useState(() => {
    try {
      return localStorage.getItem(meetKey(atendimento.id)) ?? ""
    } catch {
      return ""
    }
  })
  const [draft, setDraft] = useState(meetLink)

  const modalidade = atendimento.modalidadeExecucao
  const isPresencial = modalidade === "Presencial"
  const isRemoto = modalidade === "Remoto"

  useEffect(() => {
    if (!isPresencial || !atendimento.chamadoId) return
    let cancelled = false
    chamadoService
      .getById(atendimento.chamadoId)
      .then((ch) => {
        if (!cancelled) setLocalizacao(ch?.localizacao ?? null)
      })
      .catch(() => {
        if (!cancelled) setLocalizacao(null)
      })
    return () => {
      cancelled = true
    }
  }, [atendimento.chamadoId, isPresencial])

  useEffect(() => {
    setDraft(meetLink)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [atendimento.id])

  const guardarMeet = () => {
    const v = draft.trim()
    setMeetLink(v)
    try {
      if (v) localStorage.setItem(meetKey(atendimento.id), v)
      else localStorage.removeItem(meetKey(atendimento.id))
    } catch {
      // sem storage: mantém só em memória
    }
  }

  const mapsUrl = localizacao
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(localizacao)}`
    : null

  return (
    <div className="rounded-lg border border-line bg-brand-50/50 p-3">
      <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Como será o atendimento</p>
      <div className="mt-1">
        <ModalidadeBadge modalidade={modalidade} />
      </div>

      {isPresencial && (
        <div className="mt-2 space-y-2">
          <p className="text-xs text-muted">
            Deslocação ao local do cliente{localizacao ? ":" : "."}
            {localizacao && <span className="font-semibold text-ink"> {localizacao}</span>}
          </p>
          {mapsUrl ? (
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg bg-brand-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-700"
            >
              <MapPinIcon className="h-4 w-4" /> Ver no Google Maps
            </a>
          ) : (
            <p className="text-xs text-muted">Localização por definir no chamado.</p>
          )}
        </div>
      )}

      {isRemoto && (
        <div className="mt-2 space-y-2">
          <p className="text-xs text-muted">Atendimento à distância via Meet.</p>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Colar link do Meet (https://meet.google.com/…)"
              className="w-full rounded-lg border border-line bg-white px-3 py-1.5 text-xs outline-none focus:border-brand-500"
            />
            <button
              type="button"
              onClick={guardarMeet}
              className="shrink-0 rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-ink hover:bg-brand-50"
            >
              Guardar
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {meetLink && (
              <a
                href={meetLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg bg-brand-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-700"
              >
                <VideoCameraIcon className="h-4 w-4" /> Entrar no Meet
              </a>
            )}
            <a
              href="https://meet.google.com/new"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-ink hover:bg-brand-50"
            >
              Criar novo Meet
            </a>
          </div>
        </div>
      )}

      {!isPresencial && !isRemoto && (
        <p className="mt-1 text-xs text-muted">Modalidade por definir.</p>
      )}
    </div>
  )
}
