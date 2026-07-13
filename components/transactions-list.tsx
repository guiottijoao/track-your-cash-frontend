'use client'

import { useMemo, useState } from 'react'
import { transactions, categories, type CategoryId } from '@/lib/data'
import { formatDayGroup } from '@/lib/format'
import { TransactionItem } from '@/components/transaction-item'
import { cn } from '@/lib/utils'

type Period = 'todos' | 'este-mes' | 'mes-anterior' | '3-meses'
type Kind = 'todos' | 'credito' | 'debito'

const periods: { id: Period; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'este-mes', label: 'Este mês' },
  { id: 'mes-anterior', label: 'Mês anterior' },
  { id: '3-meses', label: 'Últimos 3 meses' },
]

const kinds: { id: Kind; label: string }[] = [
  { id: 'todos', label: 'Tudo' },
  { id: 'credito', label: 'Créditos' },
  { id: 'debito', label: 'Débitos' },
]

const PAGE_SIZE = 10

export function TransactionsList() {
  const [period, setPeriod] = useState<Period>('todos')
  const [kind, setKind] = useState<Kind>('todos')
  const [category, setCategory] = useState<CategoryId | 'todas'>('todas')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  const filtered = useMemo(() => {
    return [...transactions]
      .sort((a, b) => b.date.localeCompare(a.date))
      .filter((t) => {
        if (period === 'este-mes' && !t.date.startsWith('2026-07')) return false
        if (period === 'mes-anterior' && !t.date.startsWith('2026-06'))
          return false
        if (period === '3-meses' && t.date < '2026-05-01') return false
        if (kind === 'credito' && t.amount <= 0) return false
        if (kind === 'debito' && t.amount >= 0) return false
        if (category !== 'todas' && t.categoryId !== category) return false
        return true
      })
  }, [period, kind, category])

  const visible = filtered.slice(0, visibleCount)

  const groups = useMemo(() => {
    const map = new Map<string, typeof visible>()
    for (const t of visible) {
      const list = map.get(t.date) ?? []
      list.push(t)
      map.set(t.date, list)
    }
    return Array.from(map.entries())
  }, [visible])

  return (
    <div className="flex flex-col gap-4 px-5 pt-2">
      <div className="flex flex-col gap-2">
        <div className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {periods.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setPeriod(p.id)
                setVisibleCount(PAGE_SIZE)
              }}
              aria-pressed={period === p.id}
              className={cn(
                'shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors',
                period === p.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-muted-foreground hover:text-foreground',
              )}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {kinds.map((k) => (
            <button
              key={k.id}
              type="button"
              onClick={() => {
                setKind(k.id)
                setVisibleCount(PAGE_SIZE)
              }}
              aria-pressed={kind === k.id}
              className={cn(
                'shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors',
                kind === k.id
                  ? 'bg-foreground text-background'
                  : 'bg-secondary text-muted-foreground hover:text-foreground',
              )}
            >
              {k.label}
            </button>
          ))}
          <span aria-hidden="true" className="w-px shrink-0 bg-border" />
          <button
            type="button"
            onClick={() => {
              setCategory('todas')
              setVisibleCount(PAGE_SIZE)
            }}
            aria-pressed={category === 'todas'}
            className={cn(
              'shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors',
              category === 'todas'
                ? 'bg-foreground text-background'
                : 'bg-secondary text-muted-foreground hover:text-foreground',
            )}
          >
            Todas categorias
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setCategory(c.id)
                setVisibleCount(PAGE_SIZE)
              }}
              aria-pressed={category === c.id}
              className={cn(
                'shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors',
                category === c.id
                  ? 'bg-foreground text-background'
                  : 'bg-secondary text-muted-foreground hover:text-foreground',
              )}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {groups.length === 0 ? (
        <p className="py-16 text-center text-sm text-muted-foreground">
          Nenhuma transação encontrada para esses filtros.
        </p>
      ) : (
        groups.map(([date, items]) => (
          <section key={date} aria-label={formatDayGroup(date)}>
            <h2 className="mb-1.5 px-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {formatDayGroup(date)}
            </h2>
            <div className="flex flex-col rounded-2xl border border-border bg-card p-1">
              {items.map((t) => (
                <TransactionItem key={t.id} transaction={t} />
              ))}
            </div>
          </section>
        ))
      )}

      {filtered.length > visibleCount && (
        <button
          type="button"
          onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
          className="mb-4 h-11 rounded-xl bg-secondary text-sm font-medium text-foreground transition-colors hover:bg-secondary/70"
        >
          Carregar mais
        </button>
      )}
    </div>
  )
}
