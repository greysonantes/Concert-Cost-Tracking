import { PlusCircle } from "lucide-react";
import { ConcertForm } from "@/components/ConcertForm";
import { PageHeader } from "@/components/PageHeader";

export default function AddConcertPage() {
  return (
    <section className="space-y-8">
      <PageHeader
        title="Add Concert"
        description="Enter the details and costs for a show you attended. Total cost is calculated automatically."
        icon={PlusCircle}
      />
      <ConcertForm />
    </section>
  );
}
