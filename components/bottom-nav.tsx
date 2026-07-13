import Link from 'next/link'
import { Home, ArrowRightLeft, PieChart, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'

const items = [
  { href: '/', label: 'Início', icon: Home },
  { href: '/transactions', label: 'Transações', icon: ArrowRightLeft },
  { href: '/reports', label: 'Relatórios', icon: PieChart },
  { href: '/onboarding', label: 'Ajustes', icon: Settings },
]

export type BottomNavItem = (typeof items)[number]['href']

export function BottomNav({ activeHref }: { activeHref?: BottomNavItem }) {
  return (
    <nav
      aria-label="Navegação principal"
      className="fixed inset-x-0 bottom-0 z-50 mx-auto w-full max-w-md border-t border-border bg-card/95 backdrop-blur"
    >
      <ul className="flex items-stretch justify-around px-2 pb-4 pt-2">
        {items.map((item) => {
          const active = activeHref === item.href
          const Icon = item.icon
          return (
            <li key={item.href} className="flex-1">
              <Link
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex flex-col items-center gap-1 rounded-lg py-1.5 text-[11px] font-medium transition-colors',
                  active
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                <Icon className="size-5" aria-hidden="true" />
                {item.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
