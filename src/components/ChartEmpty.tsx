import { BarChart3 } from "lucide-react";

export function ChartEmpty({ message }: { message: string }) {
  return (
    <section className="flex h-[220px] flex-col items-center justify-center gap-2 rounded-xl bg-base-200/50 text-center sm:h-[260px]">
      <BarChart3 className="h-8 w-8 opacity-40" aria-hidden />
      <p className="max-w-xs text-sm text-base-content/60">{message}</p>
    </section>
  );
}
