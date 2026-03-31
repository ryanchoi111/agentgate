"use client";

import { FormEvent, useState } from "react";
import { supabase } from "@/lib/supabase";

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email || loading) return;
    setLoading(true);
    setError("");

    const { error: dbError } = await supabase
      .from("waitlist")
      .insert({ email });

    if (dbError) {
      setError(
        dbError.code === "23505"
          ? "You're already on the list."
          : "Something went wrong. Try again."
      );
      setLoading(false);
      return;
    }

    setSubmitted(true);
    setLoading(false);
  }

  if (submitted) {
    return (
      <p className="text-foreground text-lg">
        You&apos;re on the list. We&apos;ll be in touch.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-full max-w-md">
      {error && <p className="text-accent-amber text-sm">{error}</p>}
      <div className="flex flex-col sm:flex-row gap-3">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@company.com"
        className="flex-1 px-4 py-3 bg-card-bg border border-card-border rounded-lg text-foreground placeholder:text-muted focus:outline-none focus:border-accent-blue transition-colors"
      />
      <button
        type="submit"
        disabled={loading}
        className="px-6 py-3 bg-accent-blue text-white font-medium rounded-lg hover:brightness-110 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all disabled:opacity-50 cursor-pointer whitespace-nowrap"
      >
        {loading ? "Submitting..." : "Request Access"}
      </button>
      </div>
    </form>
  );
}
