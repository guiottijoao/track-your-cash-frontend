"use client";

import { useMemo, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { transactions, getCategory, type CategoryId } from "@/lib/data";
import { formatBRL } from "@/lib/format";
import { cn } from "@/lib/utils";
import { GlassContainer } from "./ui/glass-container";

type Period = "mes-atual" | "mes-anterior" | "3-meses" | "personalizado";

const periods: { id: Period; label: string }[] = [
  { id: "mes-atual", label: "Mês atual" },
  { id: "mes-anterior", label: "Mês anterior" },
  { id: "3-meses", label: "Últimos 3 meses" },
  { id: "personalizado", label: "Personalizado" },
];

function inPeriod(date: string, period: Period, from: string, to: string) {
  if (period === "mes-atual") return date.startsWith("2026-07");
  if (period === "mes-anterior") return date.startsWith("2026-06");
  if (period === "3-meses") return date >= "2026-05-01";
  return date >= from && date <= to;
}

export function ReportsView() {
  const [period, setPeriod] = useState<Period>("mes-atual");
  const [from, setFrom] = useState("2026-06-01");
  const [to, setTo] = useState("2026-07-10");

  const filtered = useMemo(
    () => transactions.filter((t) => inPeriod(t.date, period, from, to)),
    [period, from, to],
  );

  const totalIncome = filtered
    .filter((t) => t.amount > 0)
    .reduce((s, t) => s + t.amount, 0);
  const totalExpense = filtered
    .filter((t) => t.amount < 0)
    .reduce((s, t) => s + Math.abs(t.amount), 0);

  const byCategory = useMemo(() => {
    const map = new Map<CategoryId, number>();
    for (const t of filtered) {
      if (t.amount >= 0) continue;
      map.set(t.categoryId, (map.get(t.categoryId) ?? 0) + Math.abs(t.amount));
    }
    return Array.from(map.entries())
      .map(([id, value]) => {
        const cat = getCategory(id);
        return { name: cat.name, value, color: cat.color };
      })
      .sort((a, b) => b.value - a.value);
  }, [filtered]);

  const monthly = useMemo(() => {
    const months = [
      { key: "2026-05", label: "Mai" },
      { key: "2026-06", label: "Jun" },
      { key: "2026-07", label: "Jul" },
    ];
    return months.map((m) => {
      const items = transactions.filter((t) => t.date.startsWith(m.key));
      return {
        month: m.label,
        receitas: items
          .filter((t) => t.amount > 0)
          .reduce((s, t) => s + t.amount, 0),
        despesas: items
          .filter((t) => t.amount < 0)
          .reduce((s, t) => s + Math.abs(t.amount), 0),
      };
    });
  }, []);

  return (
    <div className="flex flex-col gap-5 px-5 pt-2 pb-4">
      <div className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {periods.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPeriod(p.id)}
            aria-pressed={period === p.id}
            className={cn(
              "shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
              period === p.id
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-muted-foreground hover:text-foreground",
            )}
          >
            {p.label}
          </button>
        ))}
      </div>

      {period === "personalizado" && (
        <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4">
          <div className="flex flex-1 flex-col gap-1">
            <label htmlFor="from" className="text-xs text-muted-foreground">
              De
            </label>
            <input
              id="from"
              type="date"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="h-10 rounded-lg border border-input bg-secondary px-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <div className="flex flex-1 flex-col gap-1">
            <label htmlFor="to" className="text-xs text-muted-foreground">
              Até
            </label>
            <input
              id="to"
              type="date"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="h-10 rounded-lg border border-input bg-secondary px-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        <GlassContainer className="flex items-center p-4">
          <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <ArrowUpRight
              className="size-3.5 text-positive"
              aria-hidden="true"
            />
            Recebido
          </span>
          <p className="mt-1 text-lg font-bold tabular-nums text-positive">
            {formatBRL(totalIncome)}
          </p>
        </GlassContainer>
        <GlassContainer className="flex items-center p-4">
          <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <ArrowDownLeft
              className="size-3.5 text-negative"
              aria-hidden="true"
            />
            Gasto
          </span>
          <p className="mt-1 text-lg font-bold tabular-nums text-negative">
            {formatBRL(totalExpense)}
          </p>
        </GlassContainer>
      </div>

      <GlassContainer aria-label="Gastos por categoria" className="p-4">
        <h2 className="text-sm font-semibold">Gastos por categoria</h2>
        {byCategory.length === 0 ? (
          <p className="py-10 text-center text-sm text-muted-foreground">
            Sem gastos no período.
          </p>
        ) : (
          <>
            <div className="relative mx-auto mt-2 h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={byCategory}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={62}
                    outerRadius={90}
                    paddingAngle={2}
                    strokeWidth={0}
                  >
                    {byCategory.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xs text-muted-foreground">Total</span>
                <span className="text-base font-bold tabular-nums">
                  {formatBRL(totalExpense)}
                </span>
              </div>
            </div>
            <ul className="mt-2 flex flex-col gap-2">
              {byCategory.map((c) => (
                <li
                  key={c.name}
                  className="flex items-center justify-between gap-3 text-sm"
                >
                  <span className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="size-2.5 rounded-full"
                      style={{ backgroundColor: c.color }}
                    />
                    {c.name}
                  </span>
                  <span className="flex items-center gap-2 tabular-nums">
                    <span className="text-xs text-muted-foreground">
                      {((c.value / totalExpense) * 100).toFixed(0)}%
                    </span>
                    <span className="font-medium">{formatBRL(c.value)}</span>
                  </span>
                </li>
              ))}
            </ul>
          </>
        )}
      </GlassContainer>

      <GlassContainer className="p-4">
        <h2 className="text-sm font-semibold">Receitas vs despesas</h2>
        <div className="mt-3 h-52 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthly} barGap={6}>
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
              />
              <YAxis hide />
              <Tooltip
                cursor={{ fill: "var(--secondary)" }}
                formatter={(value: number | string, name: string) => [
                  formatBRL(Number(value)),
                  name === "receitas" ? "Receitas" : "Despesas",
                ]}
                contentStyle={{
                  backgroundColor: "var(--popover)",
                  border: "1px solid var(--border)",
                  borderRadius: 12,
                  color: "var(--popover-foreground)",
                  fontSize: 12,
                }}
              />
              <Bar
                dataKey="receitas"
                fill="var(--positive)"
                radius={[6, 6, 0, 0]}
              />
              <Bar
                dataKey="despesas"
                fill="var(--negative)"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-2 flex items-center justify-center gap-5 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="size-2.5 rounded-full bg-positive"
            />
            Receitas
          </span>
          <span className="flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="size-2.5 rounded-full bg-negative"
            />
            Despesas
          </span>
        </div>
      </GlassContainer>
    </div>
  );
}
