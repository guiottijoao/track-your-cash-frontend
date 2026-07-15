import type { Transaction } from "@/lib/data";
import { TransactionItem } from "@/components/transaction-item";

export function GlassTransactionsContainer({
  transactions,
}: {
  transactions: Transaction[];
}) {
  const transactionsList = transactions.map((tr) => (
    <TransactionItem key={tr.id} transaction={tr} />
  ));
  return (
    <div className="relative block w-full overflow-hidden rounded-2xl">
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
        className="pointer-events-none absolute inset-px rounded-[26px]"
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

      <div className="relative flex w-full flex-col gap-1 p-1">
        {transactionsList}
      </div>
    </div>
  );
}
