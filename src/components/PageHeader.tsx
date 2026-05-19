import type { LucideIcon } from "lucide-react";

type PageHeaderProps = {
  title: string;
  description: string;
  icon?: LucideIcon;
  badge?: string;
};

export function PageHeader({
  title,
  description,
  icon: Icon,
  badge,
}: PageHeaderProps) {
  return (
    <header className="animate-fade-up space-y-2">
      <section className="flex flex-wrap items-start justify-between gap-3">
        <section className="flex items-start gap-3">
          {Icon ? (
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <Icon className="h-6 w-6" aria-hidden />
            </span>
          ) : null}
          <section>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {title}
            </h1>
            <p className="mt-1 max-w-2xl text-base text-base-content/70">
              {description}
            </p>
          </section>
        </section>
        {badge ? (
          <span className="badge badge-outline badge-lg">{badge}</span>
        ) : null}
      </section>
    </header>
  );
}
