import { ListMusic, Music2 } from "lucide-react";
import { ConcertsGrid } from "@/components/ConcertsGrid";
import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import { getUserConcerts } from "@/lib/concerts";

export default async function MyConcertsPage() {
  const concerts = await getUserConcerts();

  return (
    <section className="space-y-8">
      <PageHeader
        title="My Concerts"
        description="Every show you have logged, with costs and fun scores."
        icon={ListMusic}
        badge={
          concerts.length > 0
            ? `${concerts.length} logged`
            : undefined
        }
      />

      {concerts.length === 0 ? (
        <EmptyState
          icon={Music2}
          title="No concerts logged yet"
          description="Your concert cards will appear here with total cost, cost per hour, and Fun Points per $100."
          actionLabel="Add your first concert"
          actionHref="/add"
        />
      ) : (
        <ConcertsGrid concerts={concerts} />
      )}
    </section>
  );
}
