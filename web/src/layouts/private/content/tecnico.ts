import type { SidebarContent } from '.'

export const tecnicoSidebarContent: SidebarContent = {
  content: 'tecnico',
  items: [
    { key: 'dashboard', label: 'Meu Painel', path: '/uondo', icon: 'dashboard' },
    { key: 'atendimentos', label: 'Meus Atendimentos', path: '/uondo/atendimentos', icon: 'atendimentos' },
    { key: 'chamados', label: 'Chamados Atribuídos', path: '/uondo/chamados', icon: 'chamados' },
    { key: 'os', label: 'Minhas Ordens de Serviço', path: '/uondo/os', icon: 'os' },
    { key: 'relatorios', label: 'Meus Relatórios', path: '/uondo/relatorios', icon: 'relatorios' },
  ],
}
