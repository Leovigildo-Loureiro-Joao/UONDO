import { segments, TOTAL_CHAMADOS } from '@/features/cliente-painel/data/mock'

export function DonutChart() {
  const CIRCUMFERENCE = 2 * Math.PI * 40
  let offset = 0

  return (
    <div className="relative h-32 w-32 shrink-0">
      <svg width={128} height={128} viewBox="0 0 100 100" className="-rotate-90">
        <circle cx={50} cy={50} r={40} fill="none" stroke="#f3f4f6" strokeWidth={12} />
        {segments.map((seg) => {
          const dash = (seg.count / TOTAL_CHAMADOS) * CIRCUMFERENCE
          const gap = CIRCUMFERENCE - dash
          const el = (
            <circle
              key={seg.label}
              cx={50}
              cy={50}
              r={40}
              fill="none"
              stroke={seg.color}
              strokeWidth={12}
              strokeDasharray={`${dash} ${gap}`}
              strokeDashoffset={-offset}
              strokeLinecap="round"
            />
          )
          offset += dash
          return el
        })}
      </svg>
      <div className="absolute inset-0 flex items-center justify-center text-xl font-bold text-ink">
        {TOTAL_CHAMADOS}
      </div>
    </div>
  )
}
