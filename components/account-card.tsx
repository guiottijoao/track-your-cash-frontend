import Link from 'next/link'
import { CreditCard, Landmark, ChevronRight } from 'lucide-react'
import type { Account } from '@/lib/data'
import { formatBRL } from '@/lib/format'
import { cn } from '@/lib/utils'
import { GlassAccountCard } from '@/components/glass-account-card'

export function AccountCard({ account }: { account: Account }) {
  const positive = account.balance >= 0
  const Icon = account.type === 'cartao' ? CreditCard : Landmark

  if (account.variant === 'glass') {
    return <GlassAccountCard account={account} />
  }

  return (
    <Link
      href={`/accounts/${account.id}`}
      className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition-colors hover:bg-secondary/60"
    >
      <span
        aria-hidden="true"
        className="flex size-11 shrink-0 items-center justify-center rounded-xl text-sm font-bold"
        style={{
          backgroundColor: `color-mix(in oklch, ${account.color} 22%, transparent)`,
          color: account.color,
        }}
      >
        {account.initials}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-foreground">
          {account.name}
        </p>
        <p className="flex items-center gap-1 text-xs text-muted-foreground">
          <Icon className="size-3.5" aria-hidden="true" />
          {account.subtype}
        </p>
      </div>
      <div className="flex items-center gap-1">
        <span
          className={cn(
            'text-sm font-semibold tabular-nums',
            positive ? 'text-foreground' : 'text-negative',
          )}
        >
          {formatBRL(account.balance)}
        </span>
        <ChevronRight
          className="size-4 text-muted-foreground"
          aria-hidden="true"
        />
      </div>
    </Link>
  )
}
