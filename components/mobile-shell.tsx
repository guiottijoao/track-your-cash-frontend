import { BottomNav } from '@/components/bottom-nav'

export function MobileShell({
  children,
  withNav = true,
  activeNav,
}: {
  children: React.ReactNode
  withNav?: boolean
  activeNav?: 'home' | 'transactions' | 'reports' | 'onboarding'
}) {
  const activeHref =
    activeNav === 'home'
      ? '/'
      : activeNav === 'transactions'
        ? '/transactions'
        : activeNav === 'reports'
          ? '/reports'
          : activeNav === 'onboarding'
            ? '/onboarding'
            : undefined

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col bg-background">
      <div className={withNav ? 'flex-1 pb-24' : 'flex-1'}>{children}</div>
      {withNav && <BottomNav activeHref={activeHref} />}
    </div>
  )
}
