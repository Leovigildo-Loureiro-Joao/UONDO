import type { SidebarContent } from '.'

export const adminSidebarContent: SidebarContent = {
  content: 'administrador',
  items: [
    { key: 'dashboard', label: 'Dashboard', path: '/uondo', icon: 'dashboard' },
    { key: 'clientes', label: 'Clientes', path: '/uondo/clientes', icon: 'clientes' },
    { key: 'chamados', label: 'Chamados', path: '/uondo/chamados', icon: 'chamados', badge: 8 },
    { key: 'atendimentos', label: 'Atendimentos', path: '/uondo/atendimentos', icon: 'atendimentos' },
    { key: 'orcamentos', label: 'Orçamentos', path: '/uondo/orcamentos', icon: 'orcamentos', badge: 3 },
    { key: 'os', label: 'Ordens de Serviço', path: '/uondo/os', icon: 'os' },
    { key: 'relatorios', label: 'Relatórios', path: '/uondo/relatorios', icon: 'relatorios' },
    { key: 'tecnicos', label: 'Técnicos', path: '/uondo/tecnicos', icon: 'tecnicos' },
    { key: 'configuracoes', label: 'Configurações', path: '/uondo/configuracoes', icon: 'configuracoes' },
  ],
}
