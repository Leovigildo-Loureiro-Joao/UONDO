import { motion } from 'motion/react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { LuLayoutDashboard, LuHeadphones, LuBuilding2, LuUserCog, LuChartBar, LuBookOpen, LuSettings, LuLogOut } from 'react-icons/lu'

const sidebarLinks = [
  { to: '/admin', label: 'Visão geral', icon: LuLayoutDashboard },
  { to: '/admin/chamados', label: 'Chamados', icon: LuHeadphones },
  { to: '/admin/clientes', label: 'Clientes', icon: LuBuilding2 },
  { to: '/admin/tecnicos', label: 'Técnicos', icon: LuUserCog },
  { to: '/admin/relatorios', label: 'Relatórios', icon: LuChartBar },
  { to: '/admin/base-conhecimento', label: 'Base de conhecimento', icon: LuBookOpen },
  { to: '/admin/configuracoes', label: 'Configurações', icon: LuSettings },
]

const pageMeta: Record<string, { title: string; subtitle: string }> = {
  '/admin': {
    title: 'Organize a operação interna da UONDO',
    subtitle: 'Triagem, diagnóstico, acompanhamento e conclusões num painel pensado para a equipa técnica e administrativa.',
  },
  '/admin/chamados': {
    title: 'Todos os chamados',
    subtitle: 'Visualize, filtre e acompanhe o estado de cada solicitação de atendimento.',
  },
  '/admin/clientes': {
    title: 'Cadastro de clientes',
    subtitle: 'Registe e consulte empresas e contactos atendidos pela UONDO.',
  },
  '/admin/tecnicos': {
    title: 'Técnicos',
    subtitle: 'Gestão da equipa técnica e distribuição de chamados.',
  },
  '/admin/relatorios': {
    title: 'Relatórios de atendimento',
    subtitle: 'Acompanhe o histórico e feche chamados com diagnóstico e intervenção registados.',
  },
  '/admin/base-conhecimento': {
    title: 'Base de conhecimento',
    subtitle: 'Documentação técnica e procedimentos da equipa UONDO.',
  },
  '/admin/configuracoes': {
    title: 'Configurações',
    subtitle: 'Definições gerais do sistema e preferências da equipa.',
  },
}

function AdminDashboardLayout() {
  const location = useLocation()
  const base = '/admin' + (location.pathname === '/admin' ? '' : location.pathname.replace(/\/\d+$/, ''))
  const meta = pageMeta[base] || pageMeta['/admin']

  return (
    <div className="min-h-screen bg-uondo-shell text-ink">
      <div className="mx-auto flex w-screen  gap-3  ">
        <motion.aside
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          className="sticky flex h-screen min-w-64 flex-col gap-1  bg-gradient-to-b from-[#252a27] to-[#111412] p-4 text-white shadow-soft "
        >
          <Link to="/" className="flex items-center gap-3 px-2 pb-5 mb-4 border-b border-white/10">
            <span className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-gradient-to-br from-brand-500 to-[#111412] text-lg font-black tracking-tight shadow-lg">
              U
            </span>
            <div className="leading-tight">
              <strong className="block text-base tracking-wide">UONDO</strong>
              <span className="block text-[0.7rem] font-semibold tracking-[0.12em] text-white/60">DESK</span>
            </div>
          </Link>

          <nav className="flex flex-col gap-1" aria-label="Módulos internos">
            {sidebarLinks.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/admin'}
                  className={({ isActive }) =>
                    [
                      'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition',
                      isActive
                        ? 'bg-white/14 text-white'
                        : 'text-white/70 hover:bg-white/8 hover:text-white',
                    ].join(' ')
                  }
                >
                  <Icon className="text-base text-white/50" />
                  {item.label}
                </NavLink>
              )
            })}
          </nav>

          <Link
            to="/"
            className="mt-auto flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-white/50 transition hover:bg-white/8 hover:text-white"
          >
            <LuLogOut className="text-base" />
            Sair
          </Link>
        </motion.aside>

        <div className="flex min-w-0 flex-col w-screen gap-3 overflow-y-scroll h-screen">
          <motion.header
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="flex flex-col gap-4 rounded-[2rem] lg:flex-row lg:items-center lg:justify-between"
          >
            <div className='px-4 pt-5 pb-5'>
              
                <h1 className='font-bold text-2xl'>
                    {meta.title}
                </h1>
                <h2 className='text-sm text-gray-700'>
                    {meta.subtitle}
                </h2>
                
              
             
            </div>

            
          </motion.header>

          <main className="min-w-0">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboardLayout