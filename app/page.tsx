import Link from "next/link";
import { ArrowRight, Brain, Gauge, Moon, Target, Wind } from "lucide-react";
import { AuthPanel } from "@/components/auth-panel";
import { protocols, quickActions } from "@/lib/protocols";

const icons = [Brain, Target, Moon, Gauge, Wind];

export default function HomePage() {
  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-lg bg-navy p-5 text-warm shadow-soft sm:p-8">
        <div className="flex min-h-[430px] flex-col justify-between gap-10 sm:min-h-[520px]">
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-sage">LI RESET</p>
            <span className="rounded-md border border-white/14 px-3 py-2 text-xs font-black text-warm/76">
              3-7 min
            </span>
          </div>
          <div>
            <h1 className="max-w-3xl text-5xl font-black leading-[0.95] sm:text-7xl">
              Recupera lucidità. In 3 minuti.
            </h1>
            <p className="mt-6 max-w-xl text-base font-semibold leading-7 text-warm/78 sm:text-lg">
              Protocolli pratici per persone performanti che devono staccare, ritrovare focus o uscire dallo stress mentale.
            </p>
            <p className="mt-5 max-w-lg text-sm font-black leading-6 text-orange">
              Non devi spegnerti. Devi recuperare lucidità.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-md bg-white/8 p-3">
              <p className="text-2xl font-black">5</p>
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-warm/58">protocolli</p>
            </div>
            <div className="rounded-md bg-white/8 p-3">
              <p className="text-2xl font-black">1-5</p>
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-warm/58">check-in</p>
            </div>
            <div className="rounded-md bg-white/8 p-3">
              <p className="text-2xl font-black">0</p>
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-warm/58">spiritualità</p>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.16em] text-sage">Reset rapido</p>
          <h2 className="mt-1 text-2xl font-black text-navy">Come sta lavorando la tua testa?</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {quickActions.map((action, index) => {
            const Icon = icons[index] ?? Brain;

            return (
              <Link
                key={action.label}
                href={`/session/${action.protocolId}`}
                className="group grid min-h-24 grid-cols-[auto_1fr_auto] items-center gap-3 rounded-lg border border-line bg-white/65 p-4 shadow-soft transition hover:-translate-y-0.5 hover:border-sage"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-md bg-navy text-warm">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-base font-black leading-tight text-navy">{action.label}</span>
                  <span className="mt-1 block text-sm font-semibold leading-5 text-charcoal/65">{action.cue}</span>
                </span>
                <ArrowRight className="h-5 w-5 text-orange transition group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            );
          })}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-lg border border-line bg-white/62 p-5 shadow-soft sm:p-7">
          <p className="text-xs font-black uppercase tracking-[0.16em] text-sage">Protocollo base</p>
          <h2 className="mt-1 text-2xl font-black text-navy">Prima regoli il sistema. Poi decidi.</h2>
          <div className="mt-5 space-y-3">
            {protocols.slice(0, 3).map((protocol) => (
              <Link
                key={protocol.id}
                href={`/session/${protocol.id}`}
                className="flex items-center justify-between gap-3 rounded-md border border-line bg-warm p-4 transition hover:border-sage"
              >
                <span>
                  <span className="block font-black text-navy">{protocol.title}</span>
                  <span className="mt-1 block text-sm font-semibold text-charcoal/65">{protocol.durationMinutes} minuti</span>
                </span>
                <ArrowRight className="h-5 w-5 text-orange" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
        <AuthPanel />
      </section>

      <footer className="rounded-lg border border-line bg-white/50 p-4 text-sm font-semibold leading-6 text-charcoal/68">
        LI RESET è uno strumento di allenamento mentale e benessere quotidiano. Non sostituisce supporto medico o psicologico.
      </footer>
    </div>
  );
}
