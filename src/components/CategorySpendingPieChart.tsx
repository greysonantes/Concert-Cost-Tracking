"use client";

import { useMemo } from "react";
import type { CategoryTotal } from "@/lib/metrics";
import { formatMoney } from "@/lib/metrics";
import { pieSliceLabel } from "@/lib/chartUtils";
import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const TOP_LABEL_COUNT = 5;

export function CategorySpendingPieChart({
  categories,
  colors,
}: {
  categories: CategoryTotal[];
  colors: string[];
}) {
  const sorted = useMemo(
    () => [...categories].sort((a, b) => b.value - a.value),
    [categories],
  );

  const topLabelNames = useMemo(
    () => new Set(sorted.slice(0, TOP_LABEL_COUNT).map((c) => c.name)),
    [sorted],
  );

  function renderSliceLabel(props: { name?: string; percent?: number }) {
    if (!props.name || !topLabelNames.has(props.name)) return "";
    return pieSliceLabel(props);
  }

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
      <div className="min-h-[220px] w-full flex-1 sm:min-h-[260px]">
        <ResponsiveContainer width="100%" height={260}>
          <PieChart margin={{ top: 8, right: 8, bottom: 8, left: 8 }}>
            <Pie
              data={sorted}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={88}
              label={renderSliceLabel}
              labelLine={false}
            >
              {sorted.map((entry, i) => (
                <Cell key={entry.name} fill={colors[i % colors.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value: number) => formatMoney(value)} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <aside
        aria-label="Cost category legend"
        className="shrink-0 rounded-xl border border-base-300/50 bg-base-200/50 p-3 sm:min-w-[10.5rem] sm:max-w-[12rem]"
      >
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-base-content/60">
          Categories
        </p>
        <ul className="flex max-h-[220px] flex-col gap-2 overflow-y-auto text-sm">
          {sorted.map((category, i) => (
            <li key={category.name} className="flex items-start gap-2">
              <span
                className="mt-1 h-3 w-3 shrink-0 rounded-full"
                style={{ backgroundColor: colors[i % colors.length] }}
                aria-hidden
              />
              <span className="min-w-0 flex-1 leading-snug">
                <span className="font-medium">{category.name}</span>
                <span className="block text-xs text-base-content/60">
                  {formatMoney(category.value)}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
