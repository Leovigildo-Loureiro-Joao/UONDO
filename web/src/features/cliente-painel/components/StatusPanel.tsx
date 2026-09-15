import { Card, CardContent, CardHeader, CardTitle } from '@/components/card'
import { segments } from '@/features/cliente-painel/data/mock'
import { DonutChart } from './DonutChart'

export function StatusPanel() {
  return (
    <Card className="flex flex-col lg:col-span-2">
      <CardHeader className="border-b">
        <CardTitle className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
          Status dos chamados
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-6 pt-6">
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: 'Total', value: '12', sub: 'Meus chamados' },
            { label: 'Em progresso', value: '5', sub: 'Em andamento' },
          ].map((card) => (
            <div key={card.label} className="rounded-xl border border-gray-100 bg-gray-50 p-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {card.label}
              </span>
              <div className="mt-1 text-2xl font-bold text-ink">{card.value}</div>
              <span className="text-xs text-muted-foreground">{card.sub}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <DonutChart />
          <div className="flex flex-1 flex-col gap-2.5">
            {segments.map((seg) => (
              <div key={seg.label} className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: seg.color }} />
                <span>{seg.label}</span>
                <span className="ml-auto font-bold text-ink">{seg.count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-auto flex items-center justify-between rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Tempo médio de resposta
            </div>
            <div className="text-xs text-emerald-600">Este mês</div>
          </div>
          <div className="text-xl font-bold text-emerald-700">2h 35m</div>
        </div>
      </CardContent>
    </Card>
  )
}
