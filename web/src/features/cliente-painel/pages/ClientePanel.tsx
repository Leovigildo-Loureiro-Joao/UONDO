import { StatsGrid } from '../components/StatsGrid'
import { TicketsTable } from '../components/TicketsTable'
import { StatusPanel } from '../components/StatusPanel'

const ClientePanel = () => {
  return (
    <div className="w-full space-y-6">
      <StatsGrid />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <TicketsTable />
        <StatusPanel />
      </div>
    </div>
  )
}

export default ClientePanel
