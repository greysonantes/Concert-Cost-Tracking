import { ChartSkeleton, StatCardSkeleton } from "@/components/PageLoading";

export default function CostsOverTimeLoading() {
  return (
    <section className="animate-fade-in space-y-8">
      <PageHeaderSkeleton />
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <StatCardSkeleton key={i} />
        ))}
      </section>
      <ChartSkeleton />
      <ChartSkeleton />
    </section>
  );
}

function PageHeaderSkeleton() {
  return (
    <div className="space-y-3">
      <div className="skeleton h-10 w-72 max-w-full" />
      <div className="skeleton h-4 w-full max-w-lg" />
    </div>
  );
}
