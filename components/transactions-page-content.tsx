'use client'

import dynamic from 'next/dynamic'

const TransactionsList = dynamic(
  () => import('@/components/transactions-list').then((mod) => mod.TransactionsList),
  {
    loading: () => (
      <div className="px-5 pt-2">
        <div className="h-8 rounded-full bg-secondary/70" />
        <div className="mt-2 h-8 rounded-full bg-secondary/70" />
        <div className="mt-2 h-8 rounded-full bg-secondary/70" />
        <div className="mt-4 space-y-3">
          <div className="h-24 rounded-2xl border border-border bg-card" />
          <div className="h-24 rounded-2xl border border-border bg-card" />
        </div>
      </div>
    ),
  },
)

export function TransactionsPageContent() {
  return <TransactionsList />
}