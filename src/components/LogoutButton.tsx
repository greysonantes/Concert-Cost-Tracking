"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export function LogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    setLoading(true);
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <button
      type="button"
      className="btn btn-outline btn-sm gap-1"
      onClick={handleLogout}
      disabled={loading}
    >
      {loading ? (
        <span className="loading loading-spinner loading-xs" />
      ) : (
        <LogOut className="h-4 w-4" aria-hidden />
      )}
      Log out
    </button>
  );
}
