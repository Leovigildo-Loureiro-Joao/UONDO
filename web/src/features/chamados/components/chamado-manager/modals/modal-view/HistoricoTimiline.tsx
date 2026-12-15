import { ClockIcon } from "@heroicons/react/24/outline"
import type { HistoricoEvento } from "../../../../api/type"

export const HistoricoTimeline = ({ historico }: { historico: HistoricoEvento[] }) => {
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