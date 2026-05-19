"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  LineChart,
  Music2,
  PlusCircle,
  ListMusic,
} from "lucide-react";
import { ThemeSelector } from "./ThemeSelector";
import { LogoutButton } from "./LogoutButton";
import { PageTransition } from "./PageTransition";

const NAV = [
  {
    href: "/dashboard",
    label: "Dashboard",
    shortLabel: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    href: "/costs-over-time",
    label: "Concert Costs Over Time",
    shortLabel: "Over Time",
    icon: LineChart,
  },
  { href: "/add", label: "Add Concert", shortLabel: "Add", icon: PlusCircle },
  { href: "/concerts", label: "My Concerts", shortLabel: "My", icon: ListMusic },
];

export function AppShell({
  children,
  userEmail,
}: {
  children: React.ReactNode;
  userEmail: string;
}) {
  const pathname = usePathname();
  const initial = userEmail.charAt(0).toUpperCase();

  return (
    <div className="flex min-h-screen flex-col bg-base-200">
      <header className="sticky top-0 z-40 border-b border-base-300/60 bg-base-100/95 shadow-sm backdrop-blur">
        <div className="navbar mx-auto w-full max-w-6xl px-4 lg:px-8">
          <div className="navbar-start min-w-0 gap-2">
            <Music2 className="h-8 w-8 shrink-0 text-primary" aria-hidden />
            <div className="min-w-0">
              <p className="truncate text-lg font-bold leading-tight">
                Concert Cost Tracker
              </p>
              <p className="hidden truncate text-xs text-base-content/60 sm:block">
                Track spending, fun, and value from every show
              </p>
            </div>
          </div>

          <div className="navbar-end shrink-0 gap-2">
            <span
              className="avatar placeholder hidden md:inline-flex"
              title={userEmail}
            >
              <span className="w-9 rounded-full bg-primary/15 text-sm font-semibold text-primary">
                {initial}
              </span>
            </span>
            <span className="hidden max-w-[12rem] truncate text-sm text-base-content/70 lg:inline">
              {userEmail}
            </span>
            <ThemeSelector className="max-w-[8.5rem]" />
            <LogoutButton />
          </div>
        </div>

        <nav
          aria-label="Main"
          className="mx-auto hidden w-full max-w-6xl border-t border-base-300/40 px-4 sm:block lg:px-8"
        >
          <div
            role="tablist"
            className="tabs tabs-boxed w-full justify-start gap-1 bg-transparent py-2"
          >
            {NAV.map(({ href, label, icon: Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  role="tab"
                  aria-current={active ? "page" : undefined}
                  className={`tab gap-2 whitespace-nowrap transition-colors duration-150 ${active ? "tab-active" : ""}`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden />
                  <span className="hidden md:inline">{label}</span>
                  <span className="md:hidden">
                    {label === "Concert Costs Over Time"
                      ? "Over Time"
                      : label.split(" ")[0]}
                  </span>
                </Link>
              );
            })}
          </div>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 p-4 pb-20 sm:pb-8 lg:p-8">
        <PageTransition>{children}</PageTransition>
      </main>

      <nav
        aria-label="Main mobile"
        className="btm-nav btm-nav-md fixed inset-x-0 bottom-0 z-40 border-t border-base-300/60 bg-base-100/95 backdrop-blur sm:hidden"
      >
        {NAV.map(({ href, shortLabel, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={active ? "active text-primary" : ""}
            >
              <Icon className="h-5 w-5" aria-hidden />
              <span className="btm-nav-label text-xs">{shortLabel}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
