'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { KeyRound, Eye, EyeOff, CheckCircle2 } from 'lucide-react'

export function ApiKeyForm() {
  const router = useRouter()
  const [key, setKey] = useState('')
  const [visible, setVisible] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!key.startsWith('sk-') || key.length < 12) {
      setError('A chave deve começar com "sk-" e ter pelo menos 12 caracteres.')
      return
    }
    setError(null)
    setSaved(true)
    setTimeout(() => router.push('/'), 900)
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-3">
      <label
        htmlFor="api-key"
        className="text-sm font-medium text-foreground"
      >
        Chave de API do Pierre Finance
      </label>
      <div className="relative">
        <KeyRound
          className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <input
          id="api-key"
          type={visible ? 'text' : 'password'}
          inputMode="text"
          autoComplete="off"
          spellCheck={false}
          placeholder="sk-..."
          value={key}
          onChange={(e) => {
            setKey(e.target.value)
            setError(null)
          }}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'api-key-error' : undefined}
          className="h-12 w-full rounded-xl border border-input bg-card pl-10 pr-11 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? 'Ocultar chave' : 'Mostrar chave'}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
        >
          {visible ? (
            <EyeOff className="size-4" aria-hidden="true" />
          ) : (
            <Eye className="size-4" aria-hidden="true" />
          )}
        </button>
      </div>
      {error && (
        <p id="api-key-error" className="text-xs text-negative">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={saved}
        className="mt-1 flex h-12 items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-70"
      >
        {saved ? (
          <>
            <CheckCircle2 className="size-4" aria-hidden="true" />
            Chave salva!
          </>
        ) : (
          'Salvar e continuar'
        )}
      </button>
    </form>
  )
}
