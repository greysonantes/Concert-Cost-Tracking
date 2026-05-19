"use client";

import type { Concert } from "@/lib/types";
import type { LucideIcon } from "lucide-react";
import {
  Calendar,
  DollarSign,
  Gauge,
  PartyPopper,
  Sparkles,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { motion } from "motion/react";
import {
  dashboardSummary,
  formatMoney,
  funPointsPer100,
  totalCost,
} from "@/lib/metrics";

type StatItem = {
  label: string;
  value: string;
  hint?: string;
  icon: LucideIcon;
  accent?: "primary" | "secondary" | "success" | "warning";
};

const accentClass: Record<NonNullable<StatItem["accent"]>, string> = {
  primary: "bg-primary/15 text-primary",
  secondary: "bg-secondary/15 text-secondary",
  success: "bg-success/15 text-success",
  warning: "bg-warning/15 text-warning",
};

export function DashboardStats({ concerts }: { concerts: Concert[] }) {
  const s = dashboardSummary(concerts);

  const stats: StatItem[] = [
    { label: "Total concerts", value: String(s.count), icon: Calendar },
    {
      label: "Total spent",
      value: formatMoney(s.totalSpent),
      icon: Wallet,
      accent: "primary",
    },
    {
      label: "Avg cost / concert",
      value: formatMoney(s.avgCost),
      icon: DollarSign,
    },
    {
      label: "Avg fun rating",
      value: s.count ? s.avgFun.toFixed(1) : "—",
      icon: PartyPopper,
      accent: "secondary",
    },
    {
      label: "Avg cost / hour",
      value: formatMoney(s.avgCostPerHour),
      icon: Gauge,
    },
    {
      label: "Best value",
      value: s.bestValue ? s.bestValue.concert_name : "—",
      hint: s.bestValue
        ? `${funPointsPer100(s.bestValue).toFixed(1)} Fun Points per $100`
        : undefined,
      icon: Sparkles,
      accent: "success",
    },
    {
      label: "Most expensive",
      value: s.mostExpensive ? s.mostExpensive.concert_name : "—",
      hint: s.mostExpensive
        ? formatMoney(totalCost(s.mostExpensive))
        : undefined,
      icon: TrendingUp,
      accent: "warning",
    },
    {
      label: "Highest fun",
      value: s.highestFun ? s.highestFun.concert_name : "—",
      hint: s.highestFun ? `${s.highestFun.fun_rating} / 10` : undefined,
      icon: PartyPopper,
      accent: "secondary",
    },
  ];

  return (
    <motion.section
      className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.05 } },
      }}
    >
      {stats.map((item) => {
        const Icon = item.icon;
        const accent = item.accent ?? "primary";
        return (
          <motion.article
            key={item.label}
            className="ui-card"
            variants={{
              hidden: { opacity: 0, y: 12 },
              show: { opacity: 1, y: 0 },
            }}
            whileHover={{ y: -2, transition: { duration: 0.15 } }}
          >
            <section className="card-body gap-2 p-5">
              <section className="flex items-center gap-3">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${accentClass[accent]}`}
                >
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <p className="text-xs font-medium uppercase tracking-wide text-base-content/60">
                  {item.label}
                </p>
              </section>
              <p
                className="truncate text-xl font-bold leading-tight"
                title={item.value}
              >
                {item.value}
              </p>
              {item.hint ? (
                <p className="text-sm text-base-content/60">{item.hint}</p>
              ) : null}
            </section>
          </motion.article>
        );
      })}
    </motion.section>
  );
}
