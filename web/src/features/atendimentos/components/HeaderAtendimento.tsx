import type { HeaderAtendimentoContent } from "../content";

export const HeaderAtendimento = ({ content }: { content?: HeaderAtendimentoContent }) => {
  if (!content) return null
  return (
    <div className="flex items-start justify-between">
      <div>
        <h1 className="text-2xl font-bold text-ink">{content.title}</h1>
        <p className="mt-1 text-sm text-muted">{content.detail}</p>
      </div>
    </div>
  )
}
