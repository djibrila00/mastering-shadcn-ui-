# Mastering Shadcn Studio - Documentazione Standalone

Sistema di documentazione educativo interattivo con AI tutor integrato.

## 🚀 Quick Start

```bash
# 1. Installa dipendenze
npm install

# 2. Configura API Key
# Copia .env.local.example in .env.local e aggiungi la tua GEMINI_API_KEY
cp .env.local.example .env.local
# Modifica .env.local con la tua chiave da https://ai.google.dev

# 3. Avvia il server
npm run dev

# 4. Apri il browser
# → http://localhost:3000
```

## 📚 Contenuti

| # | Capitolo | Argomento |
|---|----------|-----------|
| 1 | **Genesis** | Architettura e scelte tecniche |
| 2 | **AI Integration** | Chatbox Gemini, System Prompt |
| 3 | **UI Mastery** | Design, risorse Shadcn custom |
| 4 | **Navigation** | Next.js App Router, routing |
| 5 | **Debugging** | Errori comuni, strategie debug |
| 6 | **Database** | SQL, Supabase, RLS |
| 7 | **Stripe** | Integrazione pagamenti |
| 8 | **Team** | Sistema ruoli, inviti |
| 9 | **Notifications** | Real-time notifiche |

## 🤖 AI Tutor

- Modello: `gemini-1.5-flash` (veloce, economico)
- Context-aware: sa quale capitolo stai leggendo
- History persistente in localStorage
- System Prompt didattico in italiano

## 🛠️ Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS v3
- Radix UI (scroll-area, separator)
- Google Gemini AI
- Lucide React icons

## 📁 Struttura

```
app/
├── layout.tsx          # Root layout con sidebar
├── page.tsx            # Homepage
├── [chapter]/          # Pagine capitoli dinamici
│   └── page.tsx
├── api/chat/           # API Gemini
│   └── route.ts
globals.css             # Stili Tailwind + shadcn

components/
├── ui/                 # Componenti shadcn
│   ├── button.tsx
│   ├── card.tsx
│   ├── input.tsx
│   ├── scroll-area.tsx
│   └── separator.tsx
├── Chatbox.tsx         # AI tutor chat
├── Sidebar.tsx         # Navigazione laterale
├── CodeBlock.tsx       # Blocchi codice
└── ContentRenderer.tsx # Renderer contenuti

lib/
├── content/            # Contenuti capitoli (TS)
│   ├── index.ts
│   ├── genesis.ts
│   ├── ai-integration.ts
│   └── ...
├── utils.ts            # cn() helper
└── gemini.ts           # SDK Gemini config

types/
└── index.ts            # TypeScript definitions
```

## 📝 Aggiungere un Capitolo

1. Crea `lib/content/nuovo-capitolo.ts`:
```typescript
import { Chapter } from '@/types';

export const nuovoCapitolo: Chapter = {
  id: 'nuovo',
  title: 'Nuovo Capitolo',
  description: 'Descrizione...',
  icon: 'BookOpen',
  sections: [
    {
      id: 'intro',
      title: 'Introduzione',
      content: [
        { type: 'paragraph', content: 'Testo...' }
      ]
    }
  ]
};
```

2. Aggiungi a `lib/content/index.ts`:
```typescript
import { nuovoCapitolo } from './nuovo-capitolo';

export const chapters = [
  // ...altri capitoli
  nuovoCapitolo,
];
```

## 🎨 Personalizzazione

### Modificare System Prompt AI

Modifica in `app/api/chat/route.ts`:
```typescript
systemInstruction: `Sei un tutor...`
```

### Cambiare Colori

Modifica le variabili CSS in `app/globals.css`:
```css
:root {
  --primary: 222.2 47.4% 11.2%;
  --primary-foreground: 210 40% 98%;
  /* ... */
}
```

## 🔧 Troubleshooting

**Errore: Cannot find module 'xxx'**
→ Esegui `npm install`

**Errore: GEMINI_API_KEY not configured**
→ Crea `.env.local` con la tua API key

**Chiamata API fallita**
→ Verifica che la chiave sia valida su https://ai.google.dev

## 📄 License

MIT
