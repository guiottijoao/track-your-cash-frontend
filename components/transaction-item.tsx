import Link from 'next/link'
import type { Transaction } from '@/lib/data'
import { getAccount } from '@/lib/data'
import { formatBRL, formatDate } from '@/lib/format'
import { CategoryIcon } from '@/components/category-icon'
import { cn } from '@/lib/utils'

export function TransactionItem({
  transaction,
  showAccount = true,
}: {
  transaction: Transaction
  showAccount?: boolean
}) {
  const account = getAccount(transaction.accountId)
  const positive = transaction.amount > 0

  return (
    <Link
      href={`/transactions/${transaction.id}`}
      className="flex w-full items-center gap-3 rounded-xl px-4 py-3 transition-colors hover:bg-secondary/60"
    >
      <CategoryIcon categoryId={transaction.categoryId} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-foreground">
          {transaction.description}
          {transaction.installment && (
            <span className="ml-1.5 text-xs text-muted-foreground">
              {transaction.installment.current}/{transaction.installment.total}
            </span>
          )}
        </p>
        <p className="truncate text-xs text-muted-foreground">
          {formatDate(transaction.date)}
          {showAccount && account ? ` · ${account.name}` : ''}
          {transaction.status === 'pendente' ? ' · Pendente' : ''}
        </p>
      </div>
      <span
        className={cn(
          'shrink-0 text-sm font-semibold tabular-nums',
          positive ? 'text-positive' : 'text-negative',
        )}
      >
        {positive ? '+' : ''}
        {formatBRL(transaction.amount)}
      </span>
    </Link>
  )
}
