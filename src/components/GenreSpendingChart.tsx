"use client";

import { useEffect, useState } from "react";
import type { Concert } from "@/lib/types";
import { GENRE_OPTIONS } from "@/lib/types";
import { pieSliceLabel } from "@/lib/chartUtils";
import { formatMoney, genreSpendingTotals } from "@/lib/metrics";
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

export function GenreSpendingChart({ concerts }: { concerts: Concert[] }) {
  const colors = useChartColors();
  const [mounted, setMounted] = useState(false);
  const slices = genreSpendingTotals(concerts);
  const chartSlices = slices.filter((slice) => slice.value > 0);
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
        <h2 className="card-title text-lg">Spending by genre</h2>
        <p className="text-sm text-base-content/70">
          Total concert spending grouped by the genre you chose for each show.
        </p>

        {total <= 0 ? (
          <ChartEmpty message="Add concert costs to see spending by genre." />
        ) : !mounted ? (
          <ChartPlaceholder />
        ) : (
          <>
            <ul className="flex flex-wrap gap-4 text-sm">
              {chartSlices.map((slice) => (
                <li key={slice.name} className="flex items-center gap-2">
                  <span
                    className="h-3 w-3 shrink-0 rounded-full"
                    style={{
                      backgroundColor:
                        colors[genreColorIndex(slice.name) % colors.length],
                    }}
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
                  data={chartSlices}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label={pieSliceLabel}
                  labelLine
                >
                  {chartSlices.map((slice) => (
                    <Cell
                      key={slice.name}
                      fill={
                        colors[genreColorIndex(slice.name) % colors.length]
                      }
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

function genreColorIndex(label: string): number {
  const idx = GENRE_OPTIONS.findIndex((option) => option.label === label);
  return idx >= 0 ? idx : GENRE_OPTIONS.length - 1;
}

function ChartPlaceholder() {
  return (
    <div
      className="skeleton min-h-[260px] w-full rounded-xl"
      aria-hidden
    />
  );
}
