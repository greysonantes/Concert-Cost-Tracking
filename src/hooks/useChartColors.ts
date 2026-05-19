"use client";

import { useEffect, useState } from "react";
import { useTheme } from "@/components/ThemeProvider";

const FALLBACK = [
  "#6366f1",
  "#8b5cf6",
  "#ec4899",
  "#f59e0b",
  "#10b981",
  "#06b6d4",
  "#f43f5e",
  "#84cc16",
];

function readVar(name: string): string | null {
  if (typeof window === "undefined") return null;
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
  return value || null;
}

export function useChartColors(): string[] {
  const { theme } = useTheme();
  const [colors, setColors] = useState(FALLBACK);

  useEffect(() => {
    const primary = readVar("--color-primary");
    const secondary = readVar("--color-secondary");
    const accent = readVar("--color-accent");
    const info = readVar("--color-info");
    const success = readVar("--color-success");
    const warning = readVar("--color-warning");
    const error = readVar("--color-error");

    const fromTheme = [
      primary,
      secondary,
      accent,
      info,
      success,
      warning,
      error,
    ].filter((c): c is string => Boolean(c));

    if (fromTheme.length >= 4) {
      setColors(fromTheme);
    } else {
      setColors(FALLBACK);
    }
  }, [theme]);

  return colors;
}
