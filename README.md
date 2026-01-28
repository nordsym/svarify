# Svarify - AI Recensionssvarare

Svara på alla kundrecensioner på 30 sekunder istället för 30 minuter.

## 🚀 Demo

Appen har ett inbyggt demo-läge som fungerar utan Supabase eller Claude API. Klicka på "Testa demo" för att prova!

## Tech Stack

- **Next.js 14** - React framework med App Router
- **Tailwind CSS** - Styling
- **Supabase** - Auth & databas (valfri för demo)
- **Claude API** - AI-genererade svar (mock-svar i demo)
- **Vercel** - Hosting

## Kom igång

### 1. Installera dependencies

```bash
npm install
```

### 2. Konfigurera miljövariabler

Kopiera `.env.example` till `.env.local`:

```bash
cp .env.example .env.local
```

Fyll i dina nycklar:
- `NEXT_PUBLIC_SUPABASE_URL` - Supabase projekt-URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Supabase anon key
- `ANTHROPIC_API_KEY` - Claude API-nyckel

### 3. Starta development-server

```bash
npm run dev
```

Öppna [http://localhost:3000](http://localhost:3000)

## Funktioner

- ✅ Landing page med value prop
- ✅ Auth (signup/login) + demo-läge
- ✅ Dashboard med recensionslista
- ✅ Mock-data för Google/Facebook-recensioner
- ✅ AI-svar generator (Claude API eller mock)
- ✅ Inställningar för ton och längd
- ✅ Approval-knapp för att "posta" svar
- ✅ Filter (alla/obesvarade/negativa)
- ✅ Statistik-översikt

## Supabase Setup (valfritt)

Om du vill använda riktig auth:

1. Skapa ett projekt på [supabase.com](https://supabase.com)
2. Aktivera Email auth i Authentication → Providers
3. Kopiera URL och anon key till `.env.local`

## Deploy till Vercel

1. Pusha till GitHub
2. Importera i Vercel
3. Lägg till environment variables
4. Deploy!

## Licens

MIT
