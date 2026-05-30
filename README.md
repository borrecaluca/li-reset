# LI RESET

LI RESET è una micro-app mobile-first di mental recovery per persone performanti che non riescono a staccare, perdono focus o vivono stress mentale. Propone protocolli pratici di 3-7 minuti, con check-in prima/dopo e salvataggio sessione su Supabase.

Disclaimer: LI RESET è uno strumento di allenamento mentale e benessere quotidiano. Non sostituisce supporto medico o psicologico.

## Stack

- Next.js 14
- TypeScript
- Tailwind CSS
- Supabase Auth + Database
- Vercel-ready

## Installazione

```bash
npm install
cp .env.example .env.local
npm run dev
```

Apri `http://localhost:3000`.

## Variabili ambiente

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

## Setup Supabase

1. Crea un progetto Supabase.
2. Apri SQL Editor.
3. Esegui `supabase/schema.sql`.
4. Esegui `supabase/seed.sql`.
5. In Authentication, abilita Email OTP / Magic Link.
6. Aggiungi il dominio locale e quello Vercel tra gli URL consentiti se necessario.

## Funzionalita MVP

- Homepage con claim "Recupera lucidità. In 3 minuti."
- Pulsanti rapidi per stato mentale.
- Protocollo guidato con durata, step, timer, frase guida e domanda finale.
- Check-in prima/dopo su energia mentale, stress e focus.
- Salvataggio sessione su Supabase.
- Dashboard con sessioni completate, media stress prima/dopo, protocollo più usato e streak.
- Area Protocolli con 5 protocolli base.

## Deploy Vercel

1. Importa il repository su Vercel.
2. Imposta `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
3. Deploy.

Il progetto non richiede configurazioni server custom.
