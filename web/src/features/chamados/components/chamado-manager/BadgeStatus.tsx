// Mapa estático cor -> classes Tailwind.
// IMPORTANTE: não usar `bg-${color}-...` dinâmico — o Tailwind não gera
// essas classes em build (purge) e cores como carbon/brand/black quebravam.
// Cores válidas vêm dos seeds: red, amber, purple, violet, orange, blue, green, gray, slate.
const STATUS_STYLES: Record<string, string> = {
  red: 'bg-red-500/15 text-red-800 ring-1 ring-red-500/20',
  amber: 'bg-amber-500/15 text-amber-800 ring-1 ring-amber-500/20',
  orange: 'bg-orange-500/15 text-orange-800 ring-1 ring-orange-500/20',
  purple: 'bg-purple-500/15 text-purple-800 ring-1 ring-purple-500/20',
  violet: 'bg-violet-500/15 text-violet-800 ring-1 ring-violet-500/20',
  blue: 'bg-blue-500/15 text-blue-800 ring-1 ring-blue-500/20',
  green: 'bg-green-500/15 text-green-800 ring-1 ring-green-500/20',
  gray: 'bg-gray-500/15 text-gray-800 ring-1 ring-gray-500/20',
  slate: 'bg-slate-500/15 text-slate-800 ring-1 ring-slate-500/20',
  // Retrocompatibilidade (seeds antigos): carbon -> slate, black -> slate, brand -> orange
  carbon: 'bg-slate-500/15 text-slate-800 ring-1 ring-slate-500/20',
  black: 'bg-slate-500/15 text-slate-800 ring-1 ring-slate-500/20',
  brand: 'bg-orange-500/15 text-orange-800 ring-1 ring-orange-500/20',
}

export const StatusBadge = ({ status, color }: { status: string, color: string }) => {
  const styles = STATUS_STYLES[color] ?? STATUS_STYLES.gray

  return (
    <span className={`inline-flex items-center text-nowrap rounded-full px-2 py-1 text-xs font-semibold ${styles}`}>
      {status}
    </span>
  )
}
