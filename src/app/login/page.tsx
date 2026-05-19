import { LoginAuthCard } from "@/components/LoginAuthCard";
import { SupabaseConfigCheck } from "@/components/SupabaseConfigCheck";
import { LoginHero } from "@/components/LoginHero";
import { ThemeSelector } from "@/components/ThemeSelector";

export default function LoginPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-primary/20 via-base-200 to-secondary/20">
      <div className="animate-blob pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-primary/30 blur-3xl" />
      <div className="animate-blob-delayed pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-secondary/30 blur-3xl" />

      <header className="relative z-10 flex justify-end p-4">
        <ThemeSelector />
      </header>

      <main className="relative z-10 mx-auto flex max-w-5xl flex-col items-center gap-10 px-4 pb-16 pt-4 lg:flex-row lg:items-center lg:justify-between lg:gap-16 lg:px-8">
        <LoginHero />
        <SupabaseConfigCheck />
        <LoginAuthCard />
      </main>
      <p className="relative z-10 pb-4 text-center text-xs text-base-content/50">
        Production build includes festival charts and top navigation tabs.
      </p>
    </div>
  );
}
