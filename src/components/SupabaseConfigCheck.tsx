"use client";

import { useMemo } from "react";

export function SupabaseConfigCheck() {
  const status = useMemo(() => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) {
      return {
        ok: false,
        message:
          "Supabase keys are missing in the app. Check .env.local and restart npm run dev.",
      };
    }
    if (!url.includes(".supabase.co")) {
      return {
        ok: false,
        message:
          "NEXT_PUBLIC_SUPABASE_URL does not look like a Supabase project URL.",
      };
    }
    return { ok: true, message: "" };
  }, []);

  if (status.ok) return null;

  return (
    <p role="alert" className="alert alert-warning mb-4 text-sm shadow-sm">
      {status.message}
    </p>
  );
}
