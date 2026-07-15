import Link from "next/link";
import { Home, ArrowRightLeft, PieChart, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/", label: "Início", icon: Home },
  { href: "/transactions", label: "Transações", icon: ArrowRightLeft },
  { href: "/reports", label: "Relatórios", icon: PieChart },
  { href: "/onboarding", label: "Ajustes", icon: Settings },
];

const home = items[0];
const settings = items[items.length - 1];

export type BottomNavItem = (typeof items)[number]["href"];

export function BottomNav({ activeHref }: { activeHref?: BottomNavItem }) {
  const isHomeActive = activeHref === home.href;
  const isSettingsActive = activeHref === settings.href;
  const homeIcon = home.icon;
  const settingsIcon = settings.icon;
  return (
    <nav
      aria-label="Navegação principal"
      className="fixed inset-x-0 bottom-0 z-50 mx-auto mb-6 w-fit max-w-md border-t border-border bg-card/10 backdrop-blur rounded-3xl"
    >
      <ul className="flex items-stretch gap-2 justify-around px-1 py-1">
        {items.map((item) => {
          const active = activeHref === item.href;
          const Icon = item.icon;
          return (
            <li key={item.href} className="flex-1">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex w-full flex-col items-center gap-1 rounded-2xl px-3 py-1.5 text-[11px] font-medium transition-colors",
                  active
                    ? "text-primary"
                    : "text-nav-items hover:text-foreground",
                )}
              >
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 rounded-2xl bg-white/6 shadow-[inset_0_1px_0_rgba(255,255,255,.1),inset_0_-1px_0_rgba(255,255,255,.06)]"
                  />
                )}
                <Icon className="size-5" aria-hidden="true" />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
