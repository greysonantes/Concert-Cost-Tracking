"use client";

import { useEffect, useState } from "react";
import type { Concert } from "@/lib/types";
import { pieSliceLabel } from "@/lib/chartUtils";
import { eventTypeSpendingTotals, formatMoney } from "@/lib/metrics";
import { useChartColors } from "@/hooks/useChartColors";
import { ChartEmpty } from "./ChartEmpty";
import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

export function EventTypeSpendingChart({
  concerts,
}: {
  concerts: Concert[];
}) {
  const colors = useChartColors();
  const [mounted, setMounted] = useState(false);
  const slices = eventTypeSpendingTotals(concerts);
  const total = slices.reduce((sum, row) => sum + row.value, 0);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (concerts.length === 0) {
    return null;
  }

  return (
    <article className="ui-card">
      <section className="card-body">
        <h2 className="card-title text-lg">
          Festival vs not a festival spending
        </h2>
        <p className="text-sm text-base-content/70">
          Total concert spending split by whether each show was a festival or a
          regular concert.
        </p>

        {total <= 0 ? (
          <ChartEmpty message="Add concert costs to see festival vs non-festival spending." />
        ) : !mounted ? (
          <ChartPlaceholder />
        ) : (
          <>
            <ul className="flex flex-wrap gap-4 text-sm">
              {slices.map((slice, i) => (
                <li key={slice.name} className="flex items-center gap-2">
                  <span
                    className="h-3 w-3 shrink-0 rounded-full"
                    style={{ backgroundColor: colors[i % colors.length] }}
                    aria-hidden
                  />
                  <span>
                    <span className="font-semibold">{slice.name}</span>
                    {": "}
                    {formatMoney(slice.value)}
                    <span className="text-base-content/60">
                      {" "}
                      ({total > 0 ? ((slice.value / total) * 100).toFixed(0) : 0}
                      %)
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            <ResponsiveContainer
              width="100%"
              height={280}
              className="min-h-[260px] w-full"
            >
              <PieChart>
                <Pie
                  data={slices}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label={pieSliceLabel}
                  labelLine
                >
                  {slices.map((slice, i) => (
                    <Cell
                      key={slice.name}
                      fill={colors[i % colors.length]}
                    />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => formatMoney(value)} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </>
        )}
      </section>
    </article>
  );
}

function ChartPlaceholder() {
  return (
    <div
      className="skeleton min-h-[260px] w-full rounded-xl"
      aria-hidden
    />
  );
}
