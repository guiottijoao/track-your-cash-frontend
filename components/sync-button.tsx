'use client'

import { useState } from 'react'
import { RefreshCw } from 'lucide-react'
import { cn } from '@/lib/utils'

export function SyncButton() {
  const [syncing, setSyncing] = useState(false)
  const [lastSync, setLastSync] = useState('hoje às 08:12')

  function handleSync() {
    if (syncing) return
    setSyncing(true)
    setTimeout(() => {
      setSyncing(false)
      setLastSync(
        `hoje às ${new Date().toLocaleTimeString('pt-BR', {
          hour: '2-digit',
          minute: '2-digit',
        })}`,
      )
    }, 1800)
  }

  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-muted-foreground">
        {syncing ? 'Sincronizando…' : `Sincronizado ${lastSync}`}
      </span>
      <button
        type="button"
        onClick={handleSync}
        disabled={syncing}
        aria-label="Sincronizar contas"
        className="flex size-9 items-center justify-center rounded-full bg-secondary text-foreground transition-colors hover:bg-secondary/70 disabled:opacity-60"
      >
        <RefreshCw
          className={cn('size-4', syncing && 'animate-spin')}
          aria-hidden="true"
        />
      </button>
    </div>
  )
}
