"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Pause, Play, RotateCcw, Save } from "lucide-react";
import { AuthPanel } from "@/components/auth-panel";
import { MetricScale } from "@/components/metric-scale";
import { TimerCircle } from "@/components/timer-circle";
import { getSupabaseClient } from "@/lib/supabase/client";
import type { CheckIn, Protocol } from "@/lib/types";

type Stage = "before" | "run" | "after" | "saved";

const defaultCheckIn: CheckIn = {
  energy: 3,
  stress: 3,
  focus: 3
};

type ProtocolRunnerProps = {
  protocol: Protocol;
};

export function ProtocolRunner({ protocol }: ProtocolRunnerProps) {
  const totalSeconds = protocol.durationMinutes * 60;
  const [stage, setStage] = useState<Stage>("before");
  const [before, setBefore] = useState<CheckIn>(defaultCheckIn);
  const [after, setAfter] = useState<CheckIn>(defaultCheckIn);
  const [remainingSeconds, setRemainingSeconds] = useState(totalSeconds);
  const [isRunning, setIsRunning] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [saveState, setSaveState] = useState<"idle" | "saving" | "error">("idle");
  const [saveMessage, setSaveMessage] = useState("");

  const currentStep = protocol.steps[activeStep];
  const canGoNext = activeStep < protocol.steps.length - 1;

  const stressDelta = useMemo(() => before.stress - after.stress, [after.stress, before.stress]);

  useEffect(() => {
    if (!isRunning || stage !== "run") {
      return;
    }

    const interval = window.setInterval(() => {
      setRemainingSeconds((seconds) => {
        if (seconds <= 1) {
          window.clearInterval(interval);
          setIsRunning(false);
          setStage("after");
          return 0;
        }

        return seconds - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [isRunning, stage]);

  function updateBefore(key: keyof CheckIn, value: number) {
    setBefore((current) => ({ ...current, [key]: value }));
  }

  function updateAfter(key: keyof CheckIn, value: number) {
    setAfter((current) => ({ ...current, [key]: value }));
  }

  function startProtocol() {
    setStage("run");
    setIsRunning(true);
    setRemainingSeconds(totalSeconds);
    setActiveStep(0);
  }

  function resetTimer() {
    setIsRunning(false);
    setRemainingSeconds(totalSeconds);
    setActiveStep(0);
  }

  async function saveSession() {
    const supabase = getSupabaseClient();

    if (!supabase) {
      setSaveState("error");
      setSaveMessage("Configura Supabase per salvare la sessione.");
      return;
    }

    setSaveState("saving");
    setSaveMessage("");

    const {
      data: { user }
    } = await supabase.auth.getUser();

    if (!user) {
      setSaveState("error");
      setSaveMessage("Accedi con email per salvare questa sessione.");
      return;
    }

    const { error } = await supabase.from("sessions").insert({
      user_id: user.id,
      protocol_id: protocol.id,
      stress_before: before.stress,
      stress_after: after.stress,
      focus_before: before.focus,
      focus_after: after.focus,
      energy_before: before.energy,
      energy_after: after.energy
    });

    if (error) {
      setSaveState("error");
      setSaveMessage(error.message);
      return;
    }

    setSaveState("idle");
    setStage("saved");
  }

  return (
    <div className="space-y-5">
      <Link href="/" className="inline-flex items-center gap-2 text-sm font-black text-charcoal/70">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Torna ai reset rapidi
      </Link>

      <section className="rounded-lg bg-navy p-5 text-warm shadow-soft sm:p-7">
        <p className="text-xs font-black uppercase tracking-[0.16em] text-sage">{protocol.durationMinutes} min</p>
        <h1 className="mt-2 text-3xl font-black leading-tight sm:text-4xl">{protocol.title}</h1>
        <p className="mt-3 max-w-2xl text-base font-medium leading-7 text-warm/78">{protocol.description}</p>
      </section>

      {stage === "before" && (
        <section className="rounded-lg border border-line bg-white/62 p-5 shadow-soft sm:p-7">
          <div className="mb-5">
            <p className="text-xs font-black uppercase tracking-[0.16em] text-sage">Check-in prima</p>
            <h2 className="mt-1 text-2xl font-black text-navy">Misura il sistema</h2>
          </div>
          <div className="space-y-5">
            <MetricScale name="energy" value={before.energy} onChange={(value) => updateBefore("energy", value)} />
            <MetricScale name="stress" value={before.stress} onChange={(value) => updateBefore("stress", value)} />
            <MetricScale name="focus" value={before.focus} onChange={(value) => updateBefore("focus", value)} />
          </div>
          <button
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-md bg-navy px-5 py-4 text-sm font-black text-warm transition hover:bg-charcoal"
            onClick={startProtocol}
            type="button"
          >
            <Play className="h-5 w-5" aria-hidden="true" />
            Avvia protocollo
          </button>
        </section>
      )}

      {stage === "run" && (
        <section className="space-y-5">
          <div className="rounded-lg border border-line bg-white/62 p-5 shadow-soft sm:p-7">
            <TimerCircle remainingSeconds={remainingSeconds} totalSeconds={totalSeconds} />
            <div className="mt-5 flex justify-center gap-3">
              <button
                className="flex h-12 w-12 items-center justify-center rounded-md bg-navy text-warm transition hover:bg-charcoal"
                onClick={() => setIsRunning((current) => !current)}
                type="button"
                aria-label={isRunning ? "Pausa timer" : "Riprendi timer"}
              >
                {isRunning ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
              </button>
              <button
                className="flex h-12 w-12 items-center justify-center rounded-md border border-line bg-warm text-navy transition hover:border-sage"
                onClick={resetTimer}
                type="button"
                aria-label="Riavvia timer"
              >
                <RotateCcw className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                className="flex h-12 w-12 items-center justify-center rounded-md bg-sage text-white transition hover:bg-sage/90"
                onClick={() => {
                  setIsRunning(false);
                  setStage("after");
                }}
                type="button"
                aria-label="Completa protocollo"
              >
                <Check className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="rounded-lg border border-line bg-white/62 p-5 shadow-soft sm:p-7">
            <p className="text-xs font-black uppercase tracking-[0.16em] text-sage">
              Step {activeStep + 1}/{protocol.steps.length}
            </p>
            <h2 className="mt-2 text-2xl font-black leading-tight text-navy">{currentStep}</h2>
            <p className="mt-4 rounded-md border border-orange/30 bg-orange/10 p-4 text-sm font-bold leading-6 text-charcoal">
              {protocol.guidePhrase}
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <button
                className="rounded-md border border-line bg-warm px-4 py-3 text-sm font-black text-navy transition hover:border-sage disabled:opacity-40"
                onClick={() => setActiveStep((step) => Math.max(0, step - 1))}
                disabled={activeStep === 0}
                type="button"
              >
                Indietro
              </button>
              <button
                className="rounded-md bg-navy px-4 py-3 text-sm font-black text-warm transition hover:bg-charcoal disabled:opacity-40"
                onClick={() => setActiveStep((step) => Math.min(protocol.steps.length - 1, step + 1))}
                disabled={!canGoNext}
                type="button"
              >
                Avanti
              </button>
            </div>
          </div>
        </section>
      )}

      {stage === "after" && (
        <section className="rounded-lg border border-line bg-white/62 p-5 shadow-soft sm:p-7">
          <div className="mb-5">
            <p className="text-xs font-black uppercase tracking-[0.16em] text-sage">Check-in dopo</p>
            <h2 className="mt-1 text-2xl font-black text-navy">Registra l'effetto</h2>
          </div>
          <div className="space-y-5">
            <MetricScale name="energy" value={after.energy} onChange={(value) => updateAfter("energy", value)} />
            <MetricScale name="stress" value={after.stress} onChange={(value) => updateAfter("stress", value)} />
            <MetricScale name="focus" value={after.focus} onChange={(value) => updateAfter("focus", value)} />
          </div>
          <div className="mt-6 rounded-md bg-navy p-4 text-warm">
            <p className="text-xs font-black uppercase tracking-[0.16em] text-sage">Domanda finale</p>
            <p className="mt-2 text-lg font-black leading-7">{protocol.finalQuestion}</p>
            <p className="mt-3 text-sm font-semibold text-warm/72">
              Stress: {stressDelta > 0 ? `-${stressDelta}` : stressDelta === 0 ? "stabile" : `+${Math.abs(stressDelta)}`}
            </p>
          </div>
          <button
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-md bg-orange px-5 py-4 text-sm font-black text-white transition hover:bg-orange/90 disabled:opacity-50"
            onClick={saveSession}
            disabled={saveState === "saving"}
            type="button"
          >
            <Save className="h-5 w-5" aria-hidden="true" />
            {saveState === "saving" ? "Salvataggio..." : "Salva sessione"}
          </button>
          {saveMessage && <p className="mt-3 text-sm font-bold text-charcoal/75">{saveMessage}</p>}
          {saveState === "error" && (
            <div className="mt-4">
              <AuthPanel compact onAuthChange={() => setSaveMessage("")} />
            </div>
          )}
        </section>
      )}

      {stage === "saved" && (
        <section className="rounded-lg bg-navy p-6 text-warm shadow-soft">
          <p className="text-xs font-black uppercase tracking-[0.16em] text-sage">Sessione salvata</p>
          <h2 className="mt-2 text-3xl font-black">Lucidità recuperata.</h2>
          <p className="mt-3 text-sm font-semibold leading-6 text-warm/76">
            Il dato è nel tuo diario. Ora decidi il prossimo passo, non la pressione.
          </p>
          <Link
            href="/dashboard"
            className="mt-6 inline-flex w-full items-center justify-center rounded-md bg-warm px-5 py-4 text-sm font-black text-navy transition hover:bg-white sm:w-auto"
          >
            Vai alla dashboard
          </Link>
        </section>
      )}
    </div>
  );
}
