import type { Protocol, QuickAction } from "./types";

export const protocols: Protocol[] = [
  {
    id: "reset-mentale-3-minuti",
    title: "Reset mentale 3 minuti",
    description: "Scarica il rumore cognitivo, riporta ordine e scegli il prossimo passo.",
    durationMinutes: 3,
    intent: "testa piena",
    guidePhrase: "Non devi spegnerti. Devi recuperare lucidità.",
    steps: [
      "Ferma input e notifiche. Appoggia entrambi i piedi a terra.",
      "Scrivi o nomina mentalmente le tre cose che stanno occupando più spazio.",
      "Per 60 secondi, respira dal naso e allunga l'espirazione.",
      "Scegli una sola azione utile per i prossimi 10 minuti."
    ],
    finalQuestion: "Quale pensiero posso lasciare fuori dal prossimo blocco di lavoro?"
  },
  {
    id: "respiro-4-4-4",
    title: "Respiro 4-4-4",
    description: "Regola il sistema nervoso con un ritmo semplice e misurabile.",
    durationMinutes: 4,
    intent: "stress alto",
    guidePhrase: "Prima regoli il sistema. Poi decidi.",
    steps: [
      "Inspira per 4 secondi senza forzare.",
      "Trattieni per 4 secondi mantenendo spalle e mandibola morbide.",
      "Espira per 4 secondi in modo controllato.",
      "Ripeti il ciclo e riduci ogni movimento non necessario."
    ],
    finalQuestion: "Quale decisione diventa più semplice quando il corpo scende di giri?"
  },
  {
    id: "focus-pre-performance",
    title: "Focus pre-performance",
    description: "Entra nel compito con pressione utile, attenzione pulita e prima azione chiara.",
    durationMinutes: 5,
    intent: "performance",
    guidePhrase: "Il problema non è sentire pressione. È restare dentro la pressione troppo a lungo.",
    steps: [
      "Definisci l'obiettivo operativo in una frase: cosa deve succedere ora.",
      "Riconosci la pressione senza combatterla: è energia disponibile.",
      "Fai tre respiri lenti e porta lo sguardo su un punto stabile.",
      "Visualizza i primi 30 secondi della performance, non il risultato finale.",
      "Chiudi con una micro-azione: postura, apertura, prima frase o primo gesto."
    ],
    finalQuestion: "Qual è il primo comportamento controllabile che voglio eseguire bene?"
  },
  {
    id: "chiusura-giornata",
    title: "Chiusura giornata",
    description: "Chiudi i loop aperti, abbassi il carico mentale e proteggi il recupero.",
    durationMinutes: 6,
    intent: "stacco",
    guidePhrase: "Il recupero non è pausa passiva. È una competenza di performance.",
    steps: [
      "Elenca rapidamente i loop aperti: task, persone, decisioni.",
      "Segna cosa è chiuso, cosa è rimandato, cosa richiede una prossima azione.",
      "Scegli la prima azione di domani e rendila visibile.",
      "Fai 90 secondi di respirazione lenta con espirazione più lunga.",
      "Nomina il confine: da qui in poi non risolvo, recupero."
    ],
    finalQuestion: "Cosa può aspettare domani senza perdere controllo?"
  },
  {
    id: "anti-ruminazione",
    title: "Anti-ruminazione",
    description: "Interrompi il replay mentale e torna su dati, azione e realtà presente.",
    durationMinutes: 7,
    intent: "ruminazione",
    guidePhrase: "Pensare di più non sempre chiarisce. A volte prolunga il carico.",
    steps: [
      "Scrivi la frase che la mente sta ripetendo.",
      "Separa fatti, ipotesi e scenari. Tieni solo ciò che puoi verificare.",
      "Chiediti quale parte è sotto il tuo controllo nelle prossime 24 ore.",
      "Fai un ciclo di respiro 4-4-4 per 90 secondi.",
      "Scegli una micro-azione o una rinuncia esplicita all'azione."
    ],
    finalQuestion: "Sto cercando una soluzione o sto solo ripetendo la minaccia?"
  }
];

export const quickActions: QuickAction[] = [
  {
    label: "Ho la testa piena",
    protocolId: "reset-mentale-3-minuti",
    cue: "Riduci rumore e scegli il prossimo passo."
  },
  {
    label: "Sto perdendo focus",
    protocolId: "respiro-4-4-4",
    cue: "Regola il ritmo prima di spingere."
  },
  {
    label: "Non riesco a staccare",
    protocolId: "anti-ruminazione",
    cue: "Interrompi il replay mentale."
  },
  {
    label: "Ho ansia prima di una performance",
    protocolId: "focus-pre-performance",
    cue: "Trasforma pressione in comportamento."
  },
  {
    label: "Devo chiudere la giornata",
    protocolId: "chiusura-giornata",
    cue: "Chiudi loop, non energia."
  }
];

export function getProtocolById(id: string) {
  return protocols.find((protocol) => protocol.id === id);
}

export function getProtocolTitle(id: string) {
  return getProtocolById(id)?.title ?? id;
}
