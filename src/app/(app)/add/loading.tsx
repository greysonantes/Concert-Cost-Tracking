export default function AddConcertLoading() {
  return (
    <section className="animate-fade-in space-y-8">
      <section className="space-y-3">
        <div className="skeleton h-10 w-40" />
        <div className="skeleton h-4 w-full max-w-lg" />
      </section>
      <article className="ui-card">
        <section className="card-body space-y-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="skeleton h-12 w-full" />
          ))}
        </section>
      </article>
    </section>
  );
}
