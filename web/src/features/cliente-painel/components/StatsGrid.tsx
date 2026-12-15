import { StatCard } from './StatCard'

export function StatsGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard title="Meus Chamados" value={12} subtitle="Total" />
      <StatCard title="Em Andamento" value={5} subtitle="Ativos" />
      <StatCard title="Agendamentos recentes" value={5} subtitle="Pendentes" />
      <StatCard title="Concluídos" value={25} subtitle="Este mês" />
    </div>
  )
}
