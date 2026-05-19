"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { friendlyAuthError } from "@/lib/errors";
import { FormField } from "./FormField";
import { toast } from "sonner";
import { FeedbackAlert } from "./FeedbackAlert";

export function AuthForm() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const authError = params.get("auth_error");
    if (!authError) return;

    const friendly =
      authError === "config"
        ? "Supabase is not configured on the server. Check Vercel environment variables."
        : authError === "missing_code"
          ? "Sign-in link was invalid or expired. Try logging in again."
          : decodeURIComponent(authError);

    setMessage({ type: "error", text: friendlyAuthError(friendly) });
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    let supabase;
    try {
      supabase = createClient();
    } catch (err) {
      setLoading(false);
      setMessage({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : "Supabase is not configured. Check .env.local and restart npm run dev.",
      });
      return;
    }

    if (mode === "signup") {
      const { data, error } = await supabase.auth.signUp({ email, password });
      setLoading(false);
      if (error) {
        setMessage({
          type: "error",
          text: friendlyAuthError(error.message),
        });
        return;
      }

      if (data.session) {
        window.location.assign("/dashboard");
        return;
      }

      toast.success("Account created!", {
        description:
          "Check your email if confirmation is required, then log in.",
      });
      setMode("login");
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) {
      setMessage({
        type: "error",
        text: friendlyAuthError(error.message),
      });
      return;
    }

    window.location.assign("/dashboard");
  }

  return (
    <article className="ui-card w-full shadow-xl">
      <section className="card-body">
        <h2 className="card-title text-2xl">
          {mode === "login" ? "Welcome back" : "Create your account"}
        </h2>
        <p className="text-sm text-base-content/70">
          {mode === "login"
            ? "Log in to track your concerts and spending."
            : "Sign up to start logging concerts and costs."}
        </p>

        {message ? (
          <FeedbackAlert type={message.type} message={message.text} />
        ) : null}

        <form onSubmit={handleSubmit} className="mt-2 space-y-4">
          <FormField label="Email" htmlFor="email">
            <input
              id="email"
              type="email"
              className="input input-bordered input-md w-full"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              placeholder="you@example.com"
            />
          </FormField>
          <FormField
            label="Password"
            htmlFor="password"
            helper="At least 6 characters"
          >
            <input
              id="password"
              type="password"
              className="input input-bordered input-md w-full"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              autoComplete={
                mode === "login" ? "current-password" : "new-password"
              }
              placeholder="••••••••"
            />
          </FormField>

          <button
            type="submit"
            className="btn btn-primary btn-md w-full"
            disabled={loading}
          >
            {loading ? (
              <span className="loading loading-spinner loading-sm" />
            ) : null}
            {loading
              ? "Please wait…"
              : mode === "login"
                ? "Log in"
                : "Sign up"}
          </button>
        </form>

        <p className="text-center text-sm">
          {mode === "login" ? (
            <>
              New here?{" "}
              <button
                type="button"
                className="link link-primary"
                onClick={() => setMode("signup")}
              >
                Create an account
              </button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button
                type="button"
                className="link link-primary"
                onClick={() => setMode("login")}
              >
                Log in
              </button>
            </>
          )}
        </p>
      </section>
    </article>
  );
}
