import Link from "next/link";
import { ChevronRight, User } from "lucide-react";
import { MobileShell } from "@/components/mobile-shell";
import { AccountCard } from "@/components/account-card";
import { TransactionItem } from "@/components/transaction-item";
import { SyncButton } from "@/components/sync-button";
import { accounts, transactions, totalBalance } from "@/lib/data";
import { formatBRL } from "@/lib/format";
import { GlassAccountCard } from "@/components/glass-account-card";
import { GlassTransactionsContainer } from "@/components/glass-transactions-container";

function splitBRL(value: number) {
  const formatted = formatBRL(value);
  const decimalIndex = formatted.lastIndexOf(",");

  if (decimalIndex === -1) {
    return { whole: formatted, cents: "" };
  }

  return {
    whole: formatted.slice(0, decimalIndex),
    cents: formatted.slice(decimalIndex),
  };
}

export default function DashboardPage() {
  const recent = [...transactions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);
  const balanceParts = splitBRL(totalBalance);

  return (
    <MobileShell activeNav="home">
      <header className="flex items-center justify-between px-5 pt-8 pb-2">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="flex size-9 items-center justify-center rounded-xl bg-primary/15 text-primary"
          >
            <User className="size-5" />
          </span>
          <h1 className="text-lg font-bold tracking-tight">Olá, João</h1>
        </div>
        <SyncButton />
      </header>

      <section className="py-4" aria-label="Saldo consolidado">
        <div className="rounded-3xl p-6 text-secondary-foreground">
          <p className="text-sm font-medium opacity-80">Saldo total</p>
          <p className="mt-1 text-4xl font-semibold tabular-nums tracking-tight">
            <span>{balanceParts.whole}</span>
            {balanceParts.cents && (
              <span className="ml-0.5 text-2xl">{balanceParts.cents}</span>
            )}
          </p>
        </div>
      </section>

      <section className="px-5 py-2" aria-label="Contas conectadas">
        <h2 className="mb-3 text-sm font-semibold text-muted-foreground">
          Contas conectadas
        </h2>
        <div className="flex flex-col gap-3">
          {accounts.map((account) => (
            <GlassAccountCard key={account.id} account={account} />
          ))}
        </div>
      </section>

      <section className="px-5 py-5" aria-label="Transações recentes">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-muted-foreground">
            Transações recentes
          </h2>
          <Link
            href="/transactions"
            className="flex items-center gap-0.5 text-xs font-medium text-primary"
          >
            Ver todas
            <ChevronRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
        <GlassTransactionsContainer transactions={recent} />
      </section>
    </MobileShell>
  );
}
