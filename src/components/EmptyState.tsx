import Link from "next/link";
import type { LucideIcon } from "lucide-react";

type EmptyStateProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel: string;
  actionHref: string;
  tips?: string[];
};

export function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  actionHref,
  tips = [],
}: EmptyStateProps) {
  return (
    <div className="ui-card animate-fade-up">
      <div className="card-body items-center py-12 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Icon className="h-8 w-8" aria-hidden />
        </span>
        <h2 className="mt-4 text-xl font-semibold">{title}</h2>
        <p className="mt-2 max-w-md text-base text-base-content/70">
          {description}
        </p>
        {tips.length > 0 ? (
          <ul className="mt-4 space-y-1 text-left text-sm text-base-content/60">
            {tips.map((tip) => (
              <li key={tip}>• {tip}</li>
            ))}
          </ul>
        ) : null}
        <Link href={actionHref} className="btn btn-primary btn-md mt-6">
          {actionLabel}
        </Link>
      </div>
    </div>
  );
}
