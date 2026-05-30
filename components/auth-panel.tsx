"use client";

import { useEffect, useState } from "react";
import { LogOut, Mail } from "lucide-react";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/client";

type AuthPanelProps = {
  compact?: boolean;
  onAuthChange?: () => void;
};

export function AuthPanel({ compact = false, onAuthChange }: AuthPanelProps) {
  const [email, setEmail] = useState("");
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const supabase = getSupabaseClient();

  useEffect(() => {
    if (!supabase) {
      return;
    }

    supabase.auth.getUser().then(({ data }) => {
      setUserEmail(data.user?.email ?? null);
    });

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange(() => {
      supabase.auth.getUser().then(({ data }) => {
        setUserEmail(data.user?.email ?? null);
        onAuthChange?.();
      });
    });

    return () => subscription.unsubscribe();
  }, [onAuthChange, supabase]);

  async function signIn() {
    if (!supabase || !email) {
      return;
    }

    setLoading(true);
    setMessage("");

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: window.location.origin
      }
    });

    setLoading(false);
    setMessage(error ? error.message : "Controlla la mail: il link di accesso è pronto.");
  }

  async function signOut() {
    if (!supabase) {
      return;
    }

    await supabase.auth.signOut();
    setUserEmail(null);
    onAuthChange?.();
  }

  if (!isSupabaseConfigured()) {
    return (
      <div className="rounded-lg border border-orange/30 bg-orange/10 p-4 text-sm font-medium text-charcoal">
        Configura Supabase in <span className="font-black">.env.local</span> per attivare accesso e salvataggio.
      </div>
    );
  }

  if (userEmail) {
    return (
      <div className="flex items-center justify-between gap-3 rounded-lg border border-line bg-white/55 p-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-sage">Accesso attivo</p>
          <p className="break-all text-sm font-semibold text-charcoal">{userEmail}</p>
        </div>
        <button
          className="flex h-10 w-10 items-center justify-center rounded-md bg-navy text-warm transition hover:bg-charcoal"
          onClick={signOut}
          type="button"
          aria-label="Esci"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    );
  }

  return (
    <div className={compact ? "space-y-3" : "rounded-lg border border-line bg-white/55 p-4 shadow-soft"}>
      {!compact && (
        <div className="mb-4">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-sage">Account</p>
          <h2 className="text-xl font-black text-navy">Salva i tuoi reset</h2>
        </div>
      )}
      <div className="flex gap-2">
        <label className="sr-only" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          className="min-w-0 flex-1 rounded-md border border-line bg-warm px-3 py-3 text-sm font-semibold text-navy outline-none transition placeholder:text-charcoal/45 focus:border-sage"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="email"
          autoComplete="email"
        />
        <button
          className="flex h-12 w-12 items-center justify-center rounded-md bg-orange text-white transition hover:bg-orange/90 disabled:opacity-50"
          onClick={signIn}
          disabled={loading || !email}
          type="button"
          aria-label="Invia link di accesso"
        >
          <Mail className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
      {message && <p className="mt-3 text-sm font-semibold text-charcoal/75">{message}</p>}
    </div>
  );
}
