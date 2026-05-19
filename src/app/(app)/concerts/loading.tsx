import { ConcertCardSkeleton } from "@/components/PageLoading";

export default function ConcertsLoading() {
  return (
    <section className="space-y-8 animate-fade-in">
      <div className="space-y-3">
        <div className="skeleton h-10 w-48" />
        <div className="skeleton h-4 w-72" />
      </div>
      <section className="grid gap-4 md:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <ConcertCardSkeleton key={i} />
        ))}
      </section>
    </section>
  );
}
