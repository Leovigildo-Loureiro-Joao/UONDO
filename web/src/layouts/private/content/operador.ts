import type { SidebarContent } from '.'

export const operadorSidebarContent: SidebarContent = {
  content: 'operador',
  items: [
    { key: 'dashboard', label: 'Painel de Triagem', path: '/uondo', icon: 'dashboard' },
    { key: 'chamados', label: 'Fila de Triagem', path: '/uondo/chamados', icon: 'chamados', badge: 8 },
    { key: 'atendimentos', label: 'Acompanhar Execução', path: '/uondo/atendimentos', icon: 'atendimentos' },
    { key: 'orcamentos', label: 'Orçamentos', path: '/uondo/orcamentos', icon: 'orcamentos', badge: 3 },
    { key: 'os', label: 'Ordens de Serviço', path: '/uondo/os', icon: 'os' },
    { key: 'clientes', label: 'Clientes', path: '/uondo/clientes', icon: 'clientes' },
    { key: 'relatorios', label: 'Relatórios', path: '/uondo/relatorios', icon: 'relatorios' },
  ],
}
