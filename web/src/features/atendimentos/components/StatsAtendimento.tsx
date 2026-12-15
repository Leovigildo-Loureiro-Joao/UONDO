import { StatCard } from "@/features/chamados/components/chamado-manager/stats/StatCard";
import type { AtendimentoAll } from "../api/type";
import type { StatsAtendimentoContent } from "../content";

export const isPendente = (a: AtendimentoAll) =>
  !a.diagnostico || a.diagnostico.trim() === "" || a.diagnostico === "por definir"

export const StatsAtendimento = ({
  atendimentos,
  content,
}: {
  atendimentos: AtendimentoAll[]
  content?: StatsAtendimentoContent[]
}) => {
  if (!content) return null
  const total = atendimentos.length
  const porDiagnosticar = atendimentos.filter(isPendente).length
  const concluidos = atendimentos.filter((a) => !!a.dataFim).length
  const emDiagnostico = total - porDiagnosticar - concluidos
  const valores: Record<string, number> = {
    "Total": total,
    "Por diagnosticar": porDiagnosticar,
    "Em diagnóstico": emDiagnostico,
    "Concluídos": concluidos,
  }
  return (
    <>
      {/* Stats — mesmo design de StatsChamado */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {content.map((s) => (
          <StatCard
            key={s.title}
            trend=""
            color={s.cor}
            icon={s.Icon}
            title={s.title}
            value={valores[s.title] ?? s.value ?? 0}
            subtitle=""
          />
        ))}
      </section>
    </>
  )
}
