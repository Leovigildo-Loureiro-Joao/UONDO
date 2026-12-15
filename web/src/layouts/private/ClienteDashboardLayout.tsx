// ClienteDashboardLayout.tsx - Layout do Cliente espelhando mini demonstração da Home
import { Outlet, Link, useLocation } from 'react-router-dom'
import type { IconType } from 'react-icons'
import { RxBell, RxPerson, RxHome, RxFile, RxPlusCircled, RxBookmark, RxArrowRight } from 'react-icons/rx'
import { RiFileChartFill } from 'react-icons/ri'
import { brandMark, brandMarkBlack } from '@/assets'

interface NavItem {
  label: string
  icon: IconType
  path: string
}

const navItems: NavItem[] = [
  { label: 'Início', icon: RxHome, path: '/cliente' },
  { label: 'Meus chamados', icon: RxFile, path: '/cliente/chamados' },
  { label: 'Abrir chamado', icon: RxPlusCircled, path: '/cliente/abrir-chamado' },
  { label: 'Base de Conhecimento', icon: RxBookmark, path: '/cliente/conhecimento' },
  { label: 'Relatórios', icon: RiFileChartFill, path: '/cliente/relatorios' },
  { label: 'Minha Conta', icon: RxPerson, path: '/cliente/conta' },
  { label: 'Sair', icon: RxArrowRight, path: '/auth' },
]

function SidebarItem({ label, icon: Icon, active }: { label: string; icon: IconType; active?: boolean }) {
  return (
    <span
      className={`flex w-full items-center gap-5 rounded-lg px-3 py-2 text-left text-sm transition ${
        active ? 'bg-sage/50 text-offwhite' : 'text-offwhite/80 hover:bg-white/10 hover:text-offwhite'
      }`}
    >
      <Icon className="text-lg shrink-0" />
      {label}
    </span>
  )
}

export default function ClienteDashboardLayout() {
  const location = useLocation()

  const currentLabel = navItems.find((item) => location.pathname === item.path)?.label ?? 'Visão geral'
  const isVisaoGeral = location.pathname === '/cliente'

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar - idêntica à mini demonstração da Home: w-60 bg-other */}
      <aside className="flex w-60 shrink-0 flex-col border-r border-white/10 bg-other p-4">
        <Link to="/cliente" className="mb-5 flex items-center gap-3">
          <img
            className="h-12 w-12 rounded-[1rem] bg-brand-500/10 p-2.5 shadow-lift"
            src={brandMark}
            alt="UONDO Desk"
          />
          <div className="flex gap-2">
            <p className="m-0 p-0 text-xl font-bold uppercase text-offwhite">UONDO</p>
            <p className="p-0 text-lg font-bold text-muted">DESK</p>
          </div>
        </Link>

        <nav className="flex-1 space-y-2" aria-label="Navegação do cliente">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path
            return (
              <Link key={item.path} to={item.path} className="block">
                <SidebarItem label={item.label} icon={item.icon} active={isActive} />
              </Link>
            )
          })}
        </nav>

        {/* rodapé opcional da sidebar - mantém mesma linguagem visual */}
        <div className="mt-4 border-t border-white/10 pt-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/40">
            Painel do Cliente
          </p>
        </div>
      </aside>

      {/* Main - idêntico à DashboarMini.tsx: flex-1 p-6 w-full */}
      <main className="flex flex-1 flex-col bg-gray-50 p-6">
        {/* Header - igual à mini demo: "Visão geral" + 2 botões circulares */}
        <div className="mb-5 flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-xl font-bold text-ink">{isVisaoGeral ? 'Visão geral' : currentLabel}</h1>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink shadow-sm transition hover:-translate-y-0.5 hover:shadow-lift"
              aria-label="Notificações"
            >
              <RxBell className="text-lg" />
            </button>
            <Link
              to="/cliente/conta"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink shadow-sm transition hover:-translate-y-0.5 hover:shadow-lift"
              aria-label="Perfil"
            >
              <RxPerson className="text-lg" />
            </Link>
          </div>
        </div>

        {/* Conteúdo da rota filha - aqui entram DashboardCards + MiniDashboard via Outlet (ClientePanel) */}
        <div className="flex-1">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
