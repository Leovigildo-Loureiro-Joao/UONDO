import { DashboardCard } from "./DashboarCard";
import { Sidebar } from "./SideBar";
import MiniDashboard from "./TicketsTable";
import { RxBell, RxPerson } from "react-icons/rx";

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-gray-50 max-h-[500px] rounded-xl">
      <Sidebar />

      <main className="flex-1 p-6">
        <div className="mb-5 flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-xl font-bold">Visão geral</h1>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink shadow-sm transition hover:-translate-y-0.5 hover:shadow-lift"
              aria-label="Notificações"
            >
              <RxBell className="text-lg" />
            </button>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink shadow-sm transition hover:-translate-y-0.5 hover:shadow-lift"
              aria-label="Perfil"
            >
              <RxPerson className="text-lg" />
            </button>
          </div>
        </div>

        <div className="mb-6 flex gap-4 flex-wrap">
          <DashboardCard title="Meus Chamados" value={12} subtitle="Total" />

          <DashboardCard title="Em Andamento" value={5} subtitle="Ativos" />
          <DashboardCard title="Agendamentos recentes" value={5} subtitle="Ativos" />
          <DashboardCard title="Concluídos" value={25} subtitle="Este mês" />
        </div>

        <MiniDashboard />
      </main>
    </div>
  );
}
