import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, CreditCard, Landmark, CalendarDays } from 'lucide-react'
import { MobileShell } from '@/components/mobile-shell'
import { TransactionItem } from '@/components/transaction-item'
import { accounts, getAccount, transactions } from '@/lib/data'
import { formatBRL, formatFullDate } from '@/lib/format'
import { cn } from '@/lib/utils'

export function generateStaticParams() {
  return accounts.map((a) => ({ id: a.id }))
}

export default async function AccountDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const account = getAccount(id)
  if (!account) notFound()

  const accountTransactions = transactions
    .filter((t) => t.accountId === account.id)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 8)

  const Icon = account.type === 'cartao' ? CreditCard : Landmark
  const usedPct = account.credit
    ? ((account.credit.limitTotal - account.credit.limitAvailable) /
        account.credit.limitTotal) *
      100
    : 0

  return (
    <MobileShell activeNav="home">
      <header className="flex items-center gap-3 px-5 pt-8 pb-2">
        <Link
          href="/"
          aria-label="Voltar para o início"
          className="flex size-9 items-center justify-center rounded-full bg-secondary text-foreground transition-colors hover:bg-secondary/70"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
        </Link>
        <h1 className="text-lg font-bold tracking-tight">Conta</h1>
      </header>

      <main className="px-5 pt-4">
        <div className="flex flex-col items-center gap-3 rounded-3xl border border-border bg-card p-6 text-center">
          <span
            aria-hidden="true"
            className="flex size-14 items-center justify-center rounded-2xl text-lg font-bold"
            style={{
              backgroundColor: `color-mix(in oklch, ${account.color} 22%, transparent)`,
              color: account.color,
            }}
          >
            {account.initials}
          </span>
          <div>
            <p className="text-base font-semibold">{account.name}</p>
            <p className="mt-0.5 flex items-center justify-center gap-1 text-xs text-muted-foreground">
              <Icon className="size-3.5" aria-hidden="true" />
              {account.subtype} · {account.bank}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">
              {account.type === 'cartao' ? 'Fatura atual' : 'Saldo atual'}
            </p>
            <p
              className={cn(
                'text-3xl font-bold tabular-nums tracking-tight',
                account.balance >= 0 ? 'text-positive' : 'text-negative',
              )}
            >
              {formatBRL(account.balance)}
            </p>
          </div>
        </div>

        {account.credit && (
          <section
            aria-label="Informações do cartão"
            className="mt-4 rounded-2xl border border-border bg-card p-4"
          >
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Limite utilizado</span>
              <span className="font-medium tabular-nums">
                {usedPct.toFixed(0)}%
              </span>
            </div>
            <div
              role="progressbar"
              aria-valuenow={Math.round(usedPct)}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Percentual do limite utilizado"
              className="mt-2 h-2 overflow-hidden rounded-full bg-secondary"
            >
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: `${usedPct}%` }}
              />
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
              <div>
                <dt className="text-xs text-muted-foreground">Limite total</dt>
                <dd className="text-sm font-semibold tabular-nums">
                  {formatBRL(account.credit.limitTotal)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">
                  Limite disponível
                </dt>
                <dd className="text-sm font-semibold tabular-nums text-positive">
                  {formatBRL(account.credit.limitAvailable)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">
                  Pagamento mínimo
                </dt>
                <dd className="text-sm font-semibold tabular-nums">
                  {formatBRL(account.credit.minimumPayment)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Vencimento</dt>
                <dd className="flex items-center gap-1 text-sm font-semibold">
                  <CalendarDays
                    className="size-3.5 text-muted-foreground"
                    aria-hidden="true"
                  />
                  {formatFullDate(account.credit.dueDate)
                    .split(',')
                    .slice(1)
                    .join(',')
                    .trim()}
                </dd>
              </div>
            </dl>
          </section>
        )}

        <section aria-label="Últimas transações" className="mt-5 pb-4">
          <h2 className="mb-2 text-sm font-semibold text-muted-foreground">
            Últimas transações
          </h2>
          {accountTransactions.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted-foreground">
              Nenhuma transação nesta conta.
            </p>
          ) : (
            <div className="flex flex-col rounded-2xl border border-border bg-card p-1">
              {accountTransactions.map((t) => (
                <TransactionItem key={t.id} transaction={t} showAccount={false} />
              ))}
            </div>
          )}
        </section>
      </main>
    </MobileShell>
  )
}
