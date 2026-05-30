import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { protocols } from "@/lib/protocols";

export default function ProtocolsPage() {
  return (
    <div className="space-y-5">
      <section className="rounded-lg bg-navy p-5 text-warm shadow-soft sm:p-7">
        <p className="text-xs font-black uppercase tracking-[0.16em] text-sage">Protocolli</p>
        <h1 className="mt-2 text-3xl font-black leading-tight sm:text-4xl">Cinque reset. Nessun rituale inutile.</h1>
        <p className="mt-3 max-w-2xl text-base font-medium leading-7 text-warm/78">
          Ogni protocollo ha una durata corta, istruzioni concrete e una domanda finale per trasformare stato mentale in scelta.
        </p>
      </section>

      <section className="grid gap-3 sm:grid-cols-2">
        {protocols.map((protocol) => (
          <Link
            key={protocol.id}
            href={`/session/${protocol.id}`}
            className="group flex min-h-64 flex-col justify-between rounded-lg border border-line bg-white/65 p-5 shadow-soft transition hover:-translate-y-0.5 hover:border-sage"
          >
            <div>
              <div className="mb-5 flex items-center justify-between">
                <span className="flex items-center gap-2 rounded-md bg-navy px-3 py-2 text-xs font-black uppercase tracking-[0.12em] text-warm">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  {protocol.durationMinutes} min
                </span>
                <ArrowRight className="h-5 w-5 text-orange transition group-hover:translate-x-1" aria-hidden="true" />
              </div>
              <h2 className="text-2xl font-black leading-tight text-navy">{protocol.title}</h2>
              <p className="mt-3 text-sm font-semibold leading-6 text-charcoal/68">{protocol.description}</p>
            </div>
            <p className="mt-6 rounded-md bg-orange/10 p-3 text-sm font-black leading-6 text-charcoal">
              {protocol.guidePhrase}
            </p>
          </Link>
        ))}
      </section>
    </div>
  );
}
