"use client";

import { Palette } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { THEME_OPTIONS } from "@/lib/types";

export function ThemeSelector({ className = "" }: { className?: string }) {
  const { theme, setTheme } = useTheme();

  return (
    <label className={`form-control w-full max-w-xs ${className}`}>
      <div className="label py-1">
        <span className="label-text flex items-center gap-1">
          <Palette className="h-4 w-4" aria-hidden />
          Theme
        </span>
      </div>
      <select
        className="select select-bordered select-sm w-full capitalize"
        value={theme}
        onChange={(e) => setTheme(e.target.value as typeof theme)}
        aria-label="Choose app theme"
      >
        {THEME_OPTIONS.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>
    </label>
  );
}


