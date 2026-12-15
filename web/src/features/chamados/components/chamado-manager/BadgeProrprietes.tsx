// Mapa estático cor -> classes Tailwind (ver BadgeStatus.tsx).
// Seeds de prioridades: baixa=green, media=amber, alta=orange, critica=red.
const PRIORIDADE_STYLES: Record<string, string> = {
  green: 'bg-green-600 text-white',
  amber: 'bg-amber-500 text-white',
  orange: 'bg-orange-500 text-white',
  red: 'bg-red-600 text-white',
  gray: 'bg-gray-500 text-white',
  slate: 'bg-slate-500 text-white',
  blue: 'bg-blue-500 text-white',
  purple: 'bg-purple-500 text-white',
  violet: 'bg-violet-500 text-white',
}

export const PrioridadeBadge = ({ prioridade, color }: { prioridade: string, color: string }) => {
  const styles = PRIORIDADE_STYLES[color] ?? PRIORIDADE_STYLES.gray

  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-bold ${styles}`}>
      {prioridade}
    </span>
  )
}
