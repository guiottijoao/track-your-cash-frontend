import { MobileShell } from '@/components/mobile-shell'
import { TransactionsPageContent } from '@/components/transactions-page-content'

export default function TransactionsPage() {
  return (
    <MobileShell activeNav="transactions">
      <header className="px-5 pt-8 pb-2">
        <h1 className="text-2xl font-bold tracking-tight">Transações</h1>
      </header>
      <TransactionsPageContent />
    </MobileShell>
  )
}
