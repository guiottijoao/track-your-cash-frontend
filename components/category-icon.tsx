import {
  UtensilsCrossed,
  Car,
  Home,
  Popcorn,
  HeartPulse,
  ShoppingBag,
  Repeat,
  Banknote,
  TrendingUp,
} from "lucide-react";
import type { CategoryId } from "@/lib/data";
import { getCategory } from "@/lib/data";

const iconMap: Record<
  CategoryId,
  React.ComponentType<{ className?: string }>
> = {
  alimentacao: UtensilsCrossed,
  transporte: Car,
  moradia: Home,
  lazer: Popcorn,
  saude: HeartPulse,
  compras: ShoppingBag,
  assinaturas: Repeat,
  salario: Banknote,
  investimentos: TrendingUp,
};

export function CategoryIcon({
  categoryId,
  size = "md",
}: {
  categoryId: CategoryId;
  size?: "md" | "lg";
}) {
  const category = getCategory(categoryId);
  const Icon = iconMap[categoryId];
  return (
    <span
      aria-hidden="true"
      className={
        size === "lg"
          ? "flex size-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.025] text-sm font-bold backdrop-blur-xl"
          : "flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.025] text-sm font-bold backdrop-blur-xl"
      }
      style={{
        color: category.color,
        boxShadow: `
              inset 0 1px 0 rgba(255,255,255,.16),
              inset 0 -1px 0 rgba(255,255,255,.04)
            `,
      }}
    >
      <Icon className={size === "lg" ? "size-7" : "size-5"} />
    </span>
  );
}
