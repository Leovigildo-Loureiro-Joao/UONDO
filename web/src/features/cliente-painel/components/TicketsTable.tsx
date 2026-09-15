import { Card, CardContent, CardHeader, CardTitle } from '@/components/card'
import { badgeStyles, tickets } from '@/features/cliente-painel/data/mock'

export function TicketsTable() {
  return (
    <Card className="flex flex-col lg:col-span-3">
      <CardHeader className="border-b">
        <CardTitle className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
          Chamados recentes
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-gray-50/50">
                {['ID', 'Título', 'Status', 'Data'].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-muted-foreground"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {tickets.map((ticket) => (
                <tr key={ticket.id} className="transition-colors hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium text-muted-foreground">{ticket.id}</td>
                  <td className="px-4 py-3 text-sm font-medium text-ink">{ticket.titulo}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${badgeStyles[ticket.status] ?? 'bg-gray-100 text-gray-600'}`}
                    >
                      {ticket.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{ticket.data}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
