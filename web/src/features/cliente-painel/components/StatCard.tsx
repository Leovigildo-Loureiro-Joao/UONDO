import { Card, CardContent, CardHeader, CardTitle } from '../../../components/card'

interface StatCardProps {
  title: string
  value: number
  subtitle: string
}

export function StatCard({ title, value, subtitle }: StatCardProps) {
  return (
    <Card className="flex-1 min-w-[180px]">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold tracking-tight text-ink">{value}</div>
        <p className="mt-1 text-xs text-muted-foreground">{subtitle}</p>
      </CardContent>
    </Card>
  )
}
