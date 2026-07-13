import { MobileShell } from '@/components/mobile-shell'
import { ReportsView } from '@/components/reports-view'

export default function ReportsPage() {
  return (
    <MobileShell activeNav="reports">
      <header className="px-5 pt-8 pb-2">
        <h1 className="text-2xl font-bold tracking-tight">Relatórios</h1>
      </header>
      <ReportsView />
    </MobileShell>
  )
}
