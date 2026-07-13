import Link from 'next/link'
import { CreditCard, Landmark, ChevronRight } from 'lucide-react'
import { formatBRL } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { Account } from '@/lib/data'

export function GlassAccountCard({ account }: { account: Account }) {
  const positive = account.balance >= 0
  const Icon = account.type === 'cartao' ? CreditCard : Landmark

  return (
    <Link
      href={`/accounts/${account.id}`}
      className="group relative isolate block overflow-hidden rounded-2xl transition-all duration-300 active:scale-[0.98]"
    >
      {/* Glass body */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 rounded-2xl bg-black/12 backdrop-blur-2xl backdrop-saturate-125"
      />

      {/* Outer border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl border border-white/10"
      />

      {/* Inner highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-px rounded-[15px]"
        style={{
          boxShadow: `
            inset 0 1px 0 rgba(255,255,255,.18),
            inset 0 -1px 0 rgba(255,255,255,.04),
            inset 1px 0 0 rgba(255,255,255,.03),
            inset -1px 0 0 rgba(255,255,255,.03)
          `,
        }}
      />

      {/* Edge lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-80"
        style={{
          background: `
            radial-gradient(circle at top left,
              rgba(255,255,255,.10),
              transparent 15%),

            radial-gradient(circle at top right,
              rgba(255,255,255,.06),
              transparent 15%),

            radial-gradient(circle at bottom left,
              rgba(255,255,255,.04),
              transparent 24%),

            radial-gradient(circle at bottom right,
              rgba(255,255,255,.08),
              transparent 30%)
          `,
        }}
      />

      {/* Very subtle center reflection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl"
        style={{
          background:
            'linear-gradient(180deg, rgba(255,255,255,.025), rgba(255,255,255,0) 45%)',
        }}
      />

      <div className="relative flex items-center gap-3 p-4">
        <span
          aria-hidden="true"
          className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.025] text-sm font-bold backdrop-blur-xl"
          style={{
            color: account.color,
            boxShadow: `
              inset 0 1px 0 rgba(255,255,255,.16),
              inset 0 -1px 0 rgba(255,255,255,.04)
            `,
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
              positive ? 'text-foreground' : 'text-negative'
            )}
          >
            {formatBRL(account.balance)}
          </span>

          <ChevronRight
            className="size-4 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </div>
      </div>
    </Link>
  )
}