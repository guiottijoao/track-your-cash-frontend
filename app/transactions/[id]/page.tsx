import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, CheckCircle2 } from "lucide-react";
import { MobileShell } from "@/components/mobile-shell";
import { CategoryIcon } from "@/components/category-icon";
import {
  getTransaction,
  getAccount,
  getCategory,
  transactions,
} from "@/lib/data";
import { formatBRL, formatFullDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { GlassContainer } from "@/components/ui/glass-container";

export function generateStaticParams() {
  return transactions.map((t) => ({ id: t.id }));
}

export default async function TransactionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const transaction = getTransaction(id);
  if (!transaction) notFound();

  const account = getAccount(transaction.accountId);
  const category = getCategory(transaction.categoryId);
  const positive = transaction.amount > 0;

  const rows: { label: string; value: React.ReactNode }[] = [
    { label: "Categoria", value: category.name },
    {
      label: "Categoria original do banco",
      value: (
        <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs">
          {transaction.originalCategory}
        </code>
      ),
    },
    { label: "Conta", value: account?.name ?? "—" },
    {
      label: "Status",
      value: (
        <span
          className={cn(
            "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium",
            transaction.status === "confirmada"
              ? "bg-positive/15 text-positive"
              : "bg-chart-4/15 text-chart-4",
          )}
        >
          {transaction.status === "confirmada" ? (
            <CheckCircle2 className="size-3.5" aria-hidden="true" />
          ) : (
            <Clock className="size-3.5" aria-hidden="true" />
          )}
          {transaction.status === "confirmada" ? "Confirmada" : "Pendente"}
        </span>
      ),
    },
  ];

  if (transaction.installment) {
    rows.push({
      label: "Parcela",
      value: `${transaction.installment.current} de ${transaction.installment.total}`,
    });
  }

  return (
    <MobileShell activeNav="transactions">
      <header className="flex items-center gap-3 px-5 pt-8 pb-2">
        <Link
          href="/transactions"
          aria-label="Voltar para transações"
          className="flex size-9 items-center justify-center rounded-full bg-secondary text-foreground transition-colors hover:bg-secondary/70"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
        </Link>
        <h1 className="text-lg font-bold tracking-tight">Detalhes</h1>
      </header>

      <main className="px-5 pt-4">
        <GlassContainer
          className="rounded-3xl border border-border bg-card p-6 text-center"
          contentFatherClassName="flex flex-col items-center gap-4"
        >
          <CategoryIcon categoryId={transaction.categoryId} size="lg" />
          <div>
            <p className="text-base font-semibold text-balance">
              {transaction.description}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {formatFullDate(transaction.date)}
            </p>
          </div>
          <p
            className={cn(
              "text-3xl font-bold tabular-nums tracking-tight",
              positive ? "text-positive" : "text-negative",
            )}
          >
            {positive ? "+" : ""}
            {formatBRL(transaction.amount)}
          </p>
          {transaction.installment && (
            <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground">
              Parcela {transaction.installment.current}/
              {transaction.installment.total}
            </span>
          )}
        </GlassContainer>

        <GlassContainer className="mt-4 flex flex-col rounded-2xl">
          {rows.map((row, i) => (
            <div
              key={row.label}
              className={cn(
                "flex items-center justify-between gap-4 px-4 py-3.5",
                i > 0 && "border-t border-border",
              )}
            >
              <dt className="text-sm text-muted-foreground">{row.label}</dt>
              <dd className="text-sm font-medium text-right">{row.value}</dd>
            </div>
          ))}
        </GlassContainer>
      </main>
    </MobileShell>
  );
}
