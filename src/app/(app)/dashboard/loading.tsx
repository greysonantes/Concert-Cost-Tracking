import {
  ChartSkeleton,
  StatCardSkeleton,
} from "@/components/PageLoading";

export default function DashboardLoading() {
  return (
    <section className="space-y-8 animate-fade-in">
      <div className="space-y-3">
        <div className="skeleton h-10 w-48" />
        <div className="skeleton h-4 w-full max-w-md" />
      </div>
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <StatCardSkeleton key={i} />
        ))}
      </section>
      <ChartSkeleton />
      <section className="grid gap-6 lg:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <ChartSkeleton key={i} />
        ))}
      </section>
    </section>
  );
}
