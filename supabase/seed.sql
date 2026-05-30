insert into public.protocols (
  id,
  title,
  description,
  duration_minutes,
  steps,
  final_question
) values
(
  'reset-mentale-3-minuti',
  'Reset mentale 3 minuti',
  'Scarica il rumore cognitivo, riporta ordine e scegli il prossimo passo.',
  3,
  '[
    "Ferma input e notifiche. Appoggia entrambi i piedi a terra.",
    "Scrivi o nomina mentalmente le tre cose che stanno occupando più spazio.",
    "Per 60 secondi, respira dal naso e allunga l''espirazione.",
    "Scegli una sola azione utile per i prossimi 10 minuti."
  ]'::jsonb,
  'Quale pensiero posso lasciare fuori dal prossimo blocco di lavoro?'
),
(
  'respiro-4-4-4',
  'Respiro 4-4-4',
  'Regola il sistema nervoso con un ritmo semplice e misurabile.',
  4,
  '[
    "Inspira per 4 secondi senza forzare.",
    "Trattieni per 4 secondi mantenendo spalle e mandibola morbide.",
    "Espira per 4 secondi in modo controllato.",
    "Ripeti il ciclo e riduci ogni movimento non necessario."
  ]'::jsonb,
  'Quale decisione diventa più semplice quando il corpo scende di giri?'
),
(
  'focus-pre-performance',
  'Focus pre-performance',
  'Entra nel compito con pressione utile, attenzione pulita e prima azione chiara.',
  5,
  '[
    "Definisci l''obiettivo operativo in una frase: cosa deve succedere ora.",
    "Riconosci la pressione senza combatterla: è energia disponibile.",
    "Fai tre respiri lenti e porta lo sguardo su un punto stabile.",
    "Visualizza i primi 30 secondi della performance, non il risultato finale.",
    "Chiudi con una micro-azione: postura, apertura, prima frase o primo gesto."
  ]'::jsonb,
  'Qual è il primo comportamento controllabile che voglio eseguire bene?'
),
(
  'chiusura-giornata',
  'Chiusura giornata',
  'Chiudi i loop aperti, abbassi il carico mentale e proteggi il recupero.',
  6,
  '[
    "Elenca rapidamente i loop aperti: task, persone, decisioni.",
    "Segna cosa è chiuso, cosa è rimandato, cosa richiede una prossima azione.",
    "Scegli la prima azione di domani e rendila visibile.",
    "Fai 90 secondi di respirazione lenta con espirazione più lunga.",
    "Nomina il confine: da qui in poi non risolvo, recupero."
  ]'::jsonb,
  'Cosa può aspettare domani senza perdere controllo?'
),
(
  'anti-ruminazione',
  'Anti-ruminazione',
  'Interrompi il replay mentale e torna su dati, azione e realtà presente.',
  7,
  '[
    "Scrivi la frase che la mente sta ripetendo.",
    "Separa fatti, ipotesi e scenari. Tieni solo ciò che puoi verificare.",
    "Chiediti quale parte è sotto il tuo controllo nelle prossime 24 ore.",
    "Fai un ciclo di respiro 4-4-4 per 90 secondi.",
    "Scegli una micro-azione o una rinuncia esplicita all''azione."
  ]'::jsonb,
  'Sto cercando una soluzione o sto solo ripetendo la minaccia?'
)
on conflict (id) do update set
  title = excluded.title,
  description = excluded.description,
  duration_minutes = excluded.duration_minutes,
  steps = excluded.steps,
  final_question = excluded.final_question;
