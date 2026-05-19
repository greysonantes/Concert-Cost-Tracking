export function StatCardSkeleton() {
  return (
    <article className="ui-card">
      <section className="card-body gap-3 p-5">
        <section className="flex items-center gap-3">
          <div className="skeleton h-10 w-10 rounded-xl" />
          <div className="skeleton h-3 w-24" />
        </section>
        <div className="skeleton h-8 w-32" />
      </section>
    </article>
  );
}

export function ConcertCardSkeleton() {
  return (
    <article className="ui-card">
      <section className="card-body gap-3">
        <div className="skeleton h-6 w-3/4" />
        <div className="skeleton h-4 w-1/2" />
        <div className="skeleton h-20 w-full rounded-xl" />
      </section>
    </article>
  );
}

export function ChartSkeleton() {
  return (
    <article className="ui-card">
      <section className="card-body">
        <div className="skeleton mb-4 h-5 w-40" />
        <div className="skeleton h-56 w-full rounded-xl" />
      </section>
    </article>
  );
}
