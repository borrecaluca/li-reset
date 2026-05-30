"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Activity, Flame, Gauge, Target } from "lucide-react";
import { AuthPanel } from "@/components/auth-panel";
import { average, currentStreak, mostUsedProtocol } from "@/lib/dashboard";
import { getProtocolTitle } from "@/lib/protocols";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/client";

type SessionRow = {
  id: string;
  protocol_id: string;
  stress_before: number;
  stress_after: number | null;
  focus_before: number;
  focus_after: number | null;
  energy_before: number;
  energy_after: number | null;
  created_at: string;
};

const statShell =
  "rounded-lg border border-line bg-white/62 p-4 shadow-soft";

export function DashboardClient() {
  const [sessions, setSessions] = useState<SessionRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const loadSessions = useCallback(async () => {
    const supabase = getSupabaseClient();

    if (!supabase) {
      setLoading(false);
      setMessage("Configura Supabase per leggere la dashboard.");
      return;
    }

    setLoading(true);
    setMessage("");

    const {
      data: { user }
    } = await supabase.auth.getUser();

    if (!user) {
      setSessions([]);
      setLoading(false);
      setMessage("Accedi per vedere i tuoi dati.");
      return;
    }

    const { data, error } = await supabase
      .from("sessions")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      setMessage(error.message);
      setLoading(false);
      return;
    }

    setSessions((data ?? []) as SessionRow[]);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadSessions();
  }, [loadSessions]);

  const stats = useMemo(() => {
    const beforeStress = sessions.map((session) => session.stress_before);
    const afterStress = sessions
      .map((session) => session.stress_after)
      .filter((value): value is number => typeof value === "number");

    return {
      completed: sessions.length,
      stressBefore: average(beforeStress),
      stressAfter: average(afterStress),
      topProtocol: mostUsedProtocol(sessions),
      streak: currentStreak(sessions.map((session) => session.created_at))
    };
  }, [sessions]);

  return (
    <div className="space-y-5">
      <section className="rounded-lg bg-navy p-5 text-warm shadow-soft sm:p-7">
        <p className="text-xs font-black uppercase tracking-[0.16em] text-sage">Dashboard personale</p>
        <h1 className="mt-2 text-3xl font-black leading-tight sm:text-4xl">Misura ciò che recuperi.</h1>
        <p className="mt-3 max-w-2xl text-base font-medium leading-7 text-warm/78">
          Pochi numeri, utili: frequenza, stress medio e protocollo che ti rimette più spesso in carreggiata.
        </p>
      </section>

      <AuthPanel onAuthChange={loadSessions} />

      {loading ? (
        <div className="rounded-lg border border-line bg-white/62 p-5 text-sm font-bold text-charcoal">
          Caricamento dati...
        </div>
      ) : message && (!isSupabaseConfigured() || sessions.length === 0) ? (
        <div className="rounded-lg border border-line bg-white/62 p-5 text-sm font-bold text-charcoal">{message}</div>
      ) : (
        <>
          <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className={statShell}>
              <Activity className="h-5 w-5 text-orange" aria-hidden="true" />
              <p className="mt-4 text-3xl font-black text-navy">{stats.completed}</p>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-charcoal/58">sessioni</p>
            </div>
            <div className={statShell}>
              <Gauge className="h-5 w-5 text-orange" aria-hidden="true" />
              <p className="mt-4 text-3xl font-black text-navy">
                {stats.stressBefore.toFixed(1)}→{stats.stressAfter.toFixed(1)}
              </p>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-charcoal/58">stress medio</p>
            </div>
            <div className={statShell}>
              <Target className="h-5 w-5 text-orange" aria-hidden="true" />
              <p className="mt-4 text-lg font-black leading-tight text-navy">{stats.topProtocol}</p>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.12em] text-charcoal/58">più usato</p>
            </div>
            <div className={statShell}>
              <Flame className="h-5 w-5 text-orange" aria-hidden="true" />
              <p className="mt-4 text-3xl font-black text-navy">{stats.streak}</p>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-charcoal/58">streak giorni</p>
            </div>
          </section>

          <section className="rounded-lg border border-line bg-white/62 p-5 shadow-soft sm:p-7">
            <div className="mb-4 flex items-end justify-between gap-3">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.16em] text-sage">Ultime sessioni</p>
                <h2 className="mt-1 text-2xl font-black text-navy">Diario essenziale</h2>
              </div>
            </div>
            {sessions.length === 0 ? (
              <p className="text-sm font-semibold leading-6 text-charcoal/70">
                Nessuna sessione salvata. Completa un protocollo e torna qui.
              </p>
            ) : (
              <div className="space-y-3">
                {sessions.slice(0, 6).map((session) => (
                  <div
                    key={session.id}
                    className="grid grid-cols-[1fr_auto] gap-3 rounded-md border border-line bg-warm p-4"
                  >
                    <div>
                      <p className="font-black text-navy">{getProtocolTitle(session.protocol_id)}</p>
                      <p className="mt-1 text-xs font-bold uppercase tracking-[0.12em] text-charcoal/50">
                        {new Intl.DateTimeFormat("it-IT", {
                          day: "2-digit",
                          month: "short",
                          hour: "2-digit",
                          minute: "2-digit"
                        }).format(new Date(session.created_at))}
                      </p>
                    </div>
                    <div className="text-right text-sm font-black text-charcoal">
                      <p>S {session.stress_before}→{session.stress_after ?? "-"}</p>
                      <p>F {session.focus_before}→{session.focus_after ?? "-"}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
