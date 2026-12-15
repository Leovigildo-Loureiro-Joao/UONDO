export interface Ticket {
  id: string
  titulo: string
  status: 'Em andamento' | 'Aguardando' | 'Concluído' | 'Cancelado'
  data: string
}

export const tickets: Ticket[] = [
  { id: '#1247', titulo: 'Impressora não conectando', status: 'Em andamento', data: '20/05' },
  { id: '#1246', titulo: 'Lentidão no computador', status: 'Aguardando', data: '19/05' },
  { id: '#1245', titulo: 'Instalação de software', status: 'Concluído', data: '18/05' },
  { id: '#1244', titulo: 'Problema de rede', status: 'Em andamento', data: '17/05' },
  { id: '#1243', titulo: 'Erro no sistema ERP', status: 'Cancelado', data: '16/05' },
  { id: '#1242', titulo: 'Configuração de e-mail', status: 'Concluído', data: '15/05' },
]

export const badgeStyles: Record<Ticket['status'], string> = {
  'Em andamento': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Aguardando: 'bg-amber-50 text-amber-700 border-amber-200',
  Concluído: 'bg-sky-50 text-sky-700 border-sky-200',
  Cancelado: 'bg-rose-50 text-rose-700 border-rose-200',
}

export interface Segment {
  label: string
  count: number
  color: string
}

export const segments: Segment[] = [
  { label: 'Concluídos', count: 25, color: '#22c55e' },
  { label: 'Em andamento', count: 5, color: '#3b82f6' },
  { label: 'Aguardando', count: 2, color: '#f59e0b' },
  { label: 'Cancelados', count: 1, color: '#ef4444' },
]

export const TOTAL_CHAMADOS = 33
