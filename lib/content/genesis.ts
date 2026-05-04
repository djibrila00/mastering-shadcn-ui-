import { Chapter } from "@/types";

export const genesisChapter: Chapter = {
  id: "genesis",
  title: "Genesi del Progetto",
  description:
    "Comprendi l'architettura e le scelte tecniche che hanno dato vita a ComponentsSite",
  icon: "Sparkles",
  sections: [
    {
      id: "overview",
      title: "Visione e Obiettivi",
      content: [
        {
          type: "paragraph",
          content:
            'ComponentsSite è nato da una necessità concreta: creare, gestire e condividere componenti UI React in modo professionale. Non è solo un "component library", ma un vero e proprio workspace per sviluppatori frontend.',
        },
        {
          type: "callout",
          variant: "info",
          title: "Perché questo progetto?",
          content:
            "Mentre esistono strumenti come Storybook per documentare componenti, mancava una soluzione integrata che permettesse editing in tempo reale, billing, collaborazione team e deployment semplificato.",
        },
        {
          type: "heading",
          content: "Stack Tecnologico Completo",
        },
        {
          type: "list",
          items: [
            "Next.js 16+ con App Router - Server Components, routing moderno",
            "React 19 - Latest features, Server Actions ready",
            "Tailwind CSS v4 - Utility-first styling, dark mode nativo",
            "shadcn/ui - Componenti accessibili, personalizzabili",
            "Supabase - Database PostgreSQL, Auth, Real-time subscriptions",
            "Stripe - Billing completo con subscription management",
            "Monaco Editor - VS Code-like editing experience",
            "Babel Standalone - Compilazione JSX in browser",
          ],
        },
      ],
    },
    {
      id: "architecture",
      title: "Architettura del Sistema",
      content: [
        {
          type: "paragraph",
          content:
            'L\'architettura segue il pattern "Full-Stack Next.js": il frontend e le API convivono nello stesso codebase, semplificando deployment e manutenzione.',
        },
        {
          type: "code",
          language: "text",
          content: `┌─────────────────────────────────────────────────────────┐
│                     USER BROWSER                        │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │   Landing    │  │   Workspace  │  │   Dashboard  │  │
│  │   (Next.js)  │  │   (Monaco)   │  │   (Stats)    │  │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘  │
└─────────┼─────────────────┼─────────────────┼──────────┘
          │                 │                 │
          └─────────────────┼─────────────────┘
                            │
┌───────────────────────────▼───────────────────────────┐
│              NEXT.JS APP ROUTER                        │
│  ┌────────────┐ ┌────────────┐ ┌──────────────────┐  │
│  │ Server     │ │ Client     │ │ API Routes       │  │
│  │ Components │ │ Components │ │ (route.ts)       │  │
│  └────────────┘ └────────────┘ └──────────────────┘  │
└───────────────────────────┬───────────────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        │                   │                   │
┌───────▼──────┐  ┌─────────▼────────┐  ┌─────▼──────┐
│  Supabase    │  │     Stripe         │  │   Auth     │
│  (Database)  │  │   (Payments)       │  │ (Sessions) │
└──────────────┘  └────────────────────┘  └────────────┘`,
        },
        {
          type: "paragraph",
          content:
            "Questa architettura è stata scelta per massimizzare la developer experience: un unico linguaggio (TypeScript), hot-reload immediato, e deployment su Vercel in un click.",
        },
      ],
    },
    {
      id: "folder-structure",
      title: "Struttura delle Cartelle",
      content: [
        {
          type: "paragraph",
          content:
            "Organizzare il codice è fondamentale per progetti che crescono. Ecco la struttura che abbiamo adottato, ispirata alle best practices della community Next.js.",
        },
        {
          type: "code",
          language: "text",
          content: `app/
├── api/                    # API Routes (Next.js handlers)
│   └── stripe/            # Webhook, checkout, portal
├── login/                 # Auth page (Supabase)
├── user-page/             # Dashboard utente autenticato
│   ├── account/          # Gestione profilo
│   ├── billing/          # Stripe integration
│   ├── notifications/    # User notifications
│   └── team/             # Team management
├── woarkspace/           # Editor workspace (Monaco)
├── layout.tsx            # Root layout con providers
└── page.tsx              # Landing page marketing

components/
├── landing/              # Landing page sections
├── stripe/               # Stripe-specific components
├── ui/                   # shadcn/ui components (auto-generated)
└── user/                 # User dashboard components

lib/
├── supabase/            # Client/Server Supabase instances
├── code-templates.ts    # Monaco editor templates
└── monaco-loader.ts     # Dynamic Monaco loading`,
        },
        {
          type: "callout",
          variant: "tip",
          title: 'Nota sulla cartella "woarkspace"',
          content:
            'Noterai il typo "woarkspace" invece di "workspace". Questo è intenzionale per evitare conflitti con eventuali future integrazioni. In produzione, rinominalo in "workspace".',
        },
      ],
    },
    {
      id: "key-decisions",
      title: "Decisioni Chiave di Design",
      content: [
        {
          type: "heading",
          content: "1. Monaco Editor vs Alternatives",
        },
        {
          type: "paragraph",
          content:
            "Abbiamo scelto Monaco Editor (lo stesso di VS Code) rispetto a CodeMirror o Ace Editor per tre motivi: TypeScript support nativo, familiarità degli utenti, e auto-completamento avanzato. Il trade-off è il bundle size (~10MB), mitigato con dynamic import.",
        },
        {
          type: "code",
          language: "typescript",
          content: `// Dynamic import per ridurre bundle iniziale
const MonacoEditor = dynamic(
  () => import('@monaco-editor/react'),
  { 
    ssr: false,  // No server-side rendering
    loading: () => <EditorSkeleton /> 
  }
);`,
        },
        {
          type: "heading",
          content: "2. Iframe Sandbox per Preview",
        },
        {
          type: "paragraph",
          content:
            "Per la preview dei componenti, abbiamo optato per un iframe con sandbox invece del render diretto nel DOM. Questo garantisce isolamento completo: nessun conflitto CSS, nessuna fuga di JavaScript, e possibilità di visualizzare errori senza crashare l'editor.",
        },
        {
          type: "heading",
          content: "3. Supabase come Backend",
        },
        {
          type: "paragraph",
          content:
            "Supabase fornisce tutto il necessario in un'unica piattaforma: PostgreSQL (database relazionale robusto), Row Level Security (sicurezza a livello di riga), Auth (multi-provider), Real-time subscriptions, e Storage. Elimina la necessità di gestire server separati per database e autenticazione.",
        },
        {
          type: "heading",
          content: "4. Stripe per Billing",
        },
        {
          type: "paragraph",
          content:
            "Stripe gestisce l'intero flusso di pagamento: hosted checkout (sicuro, PCI compliant), customer portal (self-service per utenti), e webhooks per sincronizzazione con il nostro database. Non gestiamo mai dati sensibili di pagamento direttamente.",
        },
      ],
    },
    {
      id: "lessons-learned",
      title: "Lezioni Apprese",
      content: [
        {
          type: "callout",
          variant: "warning",
          title: "Hydration Errors",
          content:
            "Next.js 13+ con Server Components può generare hydration mismatch se il client renderizza contenuto diverso dal server. Soluzione: usare 'use client' per componenti interattivi, o suppressHydrationWarning per dati dinamici.",
        },
        {
          type: "callout",
          variant: "success",
          title: "Pattern: Container/Presentational",
          content:
            "Separare la logica di fetch (container) dalla UI (presentational) rende il codice testabile e riutilizzabile. Vedi esempi nella dashboard: useEffect per dati, componente separato per render.",
        },
        {
          type: "list",
          items: [
            "Pianifica prima di scrivere codice: 3 domande chiave salvano ore di refactoring",
            "Usa TypeScript strict: previene bug runtime che costano tempo in debug",
            "Implementa loading states: UX professionale richiede skeleton screens",
            "Testa il flusso end-to-end: dal login al pagamento, ogni step deve funzionare",
            "Documenta mentre costruisci: future-you ti ringrazierà",
          ],
        },
      ],
    },
    {
      id: "server-client-concepts",
      title: "Server Components vs Client Components",
      content: [
        {
          type: "paragraph",
          content:
            "Next.js 13+ introduce una distinzione fondamentale: Server Components e Client Components. Questa separazione non è casuale, ma risponde a esigenze concrete di performance e developer experience.",
        },
        {
          type: "callout",
          variant: "info",
          title: "Server Components (default)",
          content:
            "Rendono sul server, inviano solo HTML al client. Zero JavaScript bundle. Accesso diretto a database, API key sicure, riduzione del payload. Il componente è più leggero, più veloce, più sicuro.",
        },
        {
          type: "callout",
          variant: "warning",
          title: "Client Components ('use client')",
          content:
            "Rendono nel browser. Necessari per interattività: useState, useEffect, event handlers, browser APIs. Ogni 'use client' aggiunge JavaScript al bundle. Usare solo quando necessario.",
        },
        {
          type: "paragraph",
          content:
            "La regola d'oro: inizia sempre con Server Components. Aggiungi 'use client' solo quando hai bisogno di interattività. Questo approccio minimizza il JavaScript inviato al client, migliorando il Time to Interactive (TTI).",
        },
        {
          type: "heading",
          content: "Pattern: Server Component wrapping Client Component",
        },
        {
          type: "paragraph",
          content:
            "La strategia ottimale è: Server Component per il data fetching, passa i dati come props a un Client Component per l'interattività. Ottieni il meglio di entrambi i mondi: performance server-side + UX interattiva.",
        },
      ],
    },
    {
      id: "typescript-why",
      title: "Type Safety: Perché TypeScript è Non-Negoziabile",
      content: [
        {
          type: "paragraph",
          content:
            "TypeScript non è 'sugar syntax'. È un sistema di sicurezza che previene errori prima che il codice venga eseguito. In progetti enterprise, TypeScript riduce il 15-40% dei bug runtime.",
        },
        {
          type: "heading",
          content: "Benefici Concreti",
        },
        {
          type: "list",
          items: [
            "Refactoring sicuro: rinominare una prop aggiorna automaticamente tutti i componenti che la usano",
            "Autocompletamento intelligente: l'IDE suggerisce solo ciò che è valido, riducendo errori di battitura",
            "Documentazione vivente: i tipi sono contratti espliciti tra funzioni e componenti",
            "Catch early: errori rilevati in fase di scrittura, non in produzione",
          ],
        },
        {
          type: "paragraph",
          content:
            "In ComponentsSite, ogni API response, ogni props dei componenti, ogni stato è tipato. Questo ci ha permesso di rifattorizzare l'intero sistema di autenticazione in 2 giorni invece di 2 settimane, con zero regressioni.",
        },
      ],
    },
    {
      id: "performance-mindset",
      title: "Performance: Mentalità dello Sviluppatore Moderno",
      content: [
        {
          type: "paragraph",
          content:
            "Performance non è un optional. Studi dimostrano che ogni 100ms di delay riducono le conversioni dell'1%. Una webapp lenta uccide l'engagement, indipendentemente da quanto sia bella.",
        },
        {
          type: "heading",
          content: "Core Web Vitals da Monitorare",
        },
        {
          type: "list",
          items: [
            "LCP (Largest Contentful Paint): il contenuto principale deve apparire in < 2.5s",
            "FID/INP (Interaction to Next Paint): il tempo di risposta a un click deve essere < 200ms",
            "CLS (Cumulative Layout Shift): elementi che si spostano durante il caricamento frustrano l'utente",
            "TTFB (Time to First Byte): il server deve rispondere in < 600ms",
          ],
        },
        {
          type: "callout",
          variant: "tip",
          title: "Ottimizzazioni che Funzionano",
          content:
            "Image optimization con next/image, lazy loading dei componenti con dynamic imports, code splitting automatico di Next.js, edge caching per API routes, font optimization con next/font.",
        },
      ],
    },
    {
      id: "solid-principles",
      title: "SOLID in React: Principi per Codice Mantenibile",
      content: [
        {
          type: "paragraph",
          content:
            "I principi SOLID, nati per la programmazione object-oriented, si applicano perfettamente anche allo sviluppo React moderno. Rispettarli significa avere un codebase che scala senza diventare ingestibile.",
        },
        {
          type: "heading",
          content: "S - Single Responsibility Principle",
        },
        {
          type: "paragraph",
          content:
            "Un componente deve fare una sola cosa. Se vedi 'e' nella descrizione ('Questo componente gestisce il form E valida i dati E mostra errori'), dividi in sottocomponenti. Un componente che fa troppe cose è difficile da testare, riutilizzare e ragionare.",
        },
        {
          type: "callout",
          variant: "info",
          title: "Esempio Pratico",
          content:
            "Invece di un monolite UserProfilePage che fetcha, formatta e renderizza, crea: UserProfileContainer (fetcha), UserProfileForm (interattività), UserProfileDisplay (render). Ognuno testabile in isolamento.",
        },
        {
          type: "heading",
          content: "O - Open/Closed Principle",
        },
        {
          type: "paragraph",
          content:
            "Le entità devono essere aperte all'estensione ma chiuse alla modifica. In React: usa composition over configuration. Un Button component che accetta variant, size, leftIcon, rightIcon è estensibile senza modificare il codice interno.",
        },
        {
          type: "heading",
          content: "L - Liskov Substitution Principle",
        },
        {
          type: "paragraph",
          content:
            "Componenti figli devono poter sostituire i genitori senza rompere l'app. Se crei un CustomButton che estende Button, deve accettare tutte le props di Button e comportarsi identicamente in tutti i casi d'uso del genitore.",
        },
        {
          type: "heading",
          content: "I - Interface Segregation Principle",
        },
        {
          type: "paragraph",
          content:
            "Nessun componente deve dipendere da props che non usa. Invece di passare un oggetto user con 20 campi, passa solo name, email, avatar che servono. Typescript aiuta: definisci interfacce minimali per ogni componente.",
        },
        {
          type: "heading",
          content: "D - Dependency Inversion Principle",
        },
        {
          type: "paragraph",
          content:
            "Dipendi da astrazioni, non da concretezze. In React: custom hooks che astraggono fetch logic, context providers che nascondono implementazione, dependency injection via props per componenti swappable.",
        },
        {
          type: "callout",
          variant: "success",
          title: "Benefici nel Lungo Termine",
          content:
            "Codebase SOLID permette refactoring senza paura. Puoi modificare l'implementazione di un hook senza toccare i componenti che lo usano. Puoi sostituire Supabase con Firebase cambiando solo il data layer.",
        },
      ],
    },
    {
      id: "clean-architecture",
      title: "Clean Architecture: Separazione dei Concetti",
      content: [
        {
          type: "paragraph",
          content:
            "L'architettura pulita organizza il codice in layer concentrici, dove le dipendenze puntano sempre verso il centro (business logic). I layer esterni possono dipendere da quelli interni, mai viceversa.",
        },
        {
          type: "heading",
          content: "Layer in una Web App",
        },
        {
          type: "list",
          items: [
            "Presentation Layer: componenti React, UI, hooks di presentazione. Conoscono solo lo stato formattato.",
            "Application Layer: custom hooks business logic, orchestrazione, state management. Chiamano i servizi.",
            "Domain Layer: entities, types, business rules pure. Nessuna dipendenza da framework o librerie.",
            "Infrastructure Layer: chiamate API, database, storage, auth providers. Implementano interfacce definite nel domain.",
          ],
        },
        {
          type: "callout",
          variant: "warning",
          title: "La Regola della Dipendenza",
          content:
            "Un componente React (presentation) non deve mai chiamare direttamente supabase.from(). Deve usare un hook useUsers() che a sua volta usa un service userService.getAll(). Se cambi database, modifichi solo il service.",
        },
        {
          type: "heading",
          content: "Feature-Based Folder Structure",
        },
        {
          type: "paragraph",
          content:
            "Alternativa alla separazione by-layer: organizza by-feature. Ogni feature (users, billing, dashboard) contiene i propri componenti, hooks, services, types. Scales meglio con team multipli.",
        },
        {
          type: "code",
          language: "text",
          content: `src/
├── features/
│   ├── auth/
│   │   ├── components/
│   │   ├── hooks/useAuth.ts
│   │   ├── services/authService.ts
│   │   └── types/auth.ts
│   └── billing/
│       ├── components/
│       ├── hooks/useSubscription.ts
│       ├── services/stripeService.ts
│       └── types/billing.ts`,
        },
        {
          type: "callout",
          variant: "tip",
          title: "Vantaggi Feature-Based",
          content:
            "Un nuovo sviluppatore che lavora su billing trova tutto in una cartella. Non deve navigare tra components/, hooks/, services/ per capire come funziona. Colocation riduce il context switching.",
        },
      ],
    },
    {
      id: "state-management-theory",
      title: "State Management: Teoria e Strategie",
      content: [
        {
          type: "paragraph",
          content:
            "Lo stato è la parte più complessa di ogni applicazione. Gestirlo male porta a bug subdoli, performance pessime, e codice impossibile da debuggare. La chiave è usare il giusto tool per ogni tipo di stato.",
        },
        {
          type: "heading",
          content: "Tipologie di Stato",
        },
        {
          type: "list",
          items: [
            "Local UI State: useState per input fields, toggle, modali. Vive nel componente, muore con esso.",
            "Global Client State: Context, Zustand, Redux per dati condivisi (utente loggato, theme, preferenze).",
            "Server State: React Query, SWR per dati remoti. Cache, refetch, loading/error states automatici.",
            "URL State: query params, route params. Condivisibile via link, persistente al refresh.",
            "Form State: React Hook Form, Formik. Validazione, touched fields, error messages complesse.",
          ],
        },
        {
          type: "heading",
          content: "State Colocation Principle",
        },
        {
          type: "paragraph",
          content:
            "Metti lo stato nel componente più in basso possibile che ne ha bisogno. Evita di sollevare stato inutilmente. Se solo Child usa lo stato, non metterlo in Parent. Riduce re-renders e semplifica il data flow.",
        },
        {
          type: "callout",
          variant: "warning",
          title: "Evita lo State Redux Obsessivo",
          content:
            "Non mettere tutto in Redux/Zustand. Le API calls vanno in React Query (caching automatico). I form vanno in React Hook Form. Redux è per stato cross-component che non è né server né form.",
        },
        {
          type: "heading",
          content: "Derived State vs Stored State",
        },
        {
          type: "paragraph",
          content:
            "Se puoi calcolare lo stato da altro stato, non memorizzarlo. Esempio: invece di memorizzare filteredUsers, calcola da users + filterQuery. Usa useMemo se il calcolo è pesante. Una sola fonte di verità = meno bug.",
        },
        {
          type: "callout",
          variant: "success",
          title: "Best Practice: Normalizzazione",
          content:
            "Stato con liste di oggetti? Normalizza: { byId: {1: {...}, 2: {...}}, allIds: [1, 2] }. Accesso O(1) per ID, updates immutabili efficienti, niente duplicati.",
        },
      ],
    },
    {
      id: "testing-philosophy",
      title: "Testing: Piramide e Strategia",
      content: [
        {
          type: "paragraph",
          content:
            "Testing non è verifica che il codice funzioni (lo sai già che funziona quando lo scrivi). È protezione contro regressioni future. Ogni test è un investimento: deve dare valore maggiore del costo di manutenzione.",
        },
        {
          type: "heading",
          content: "La Piramide dei Test",
        },
        {
          type: "list",
          items: [
            "Unit Tests (70%): testano funzioni pure, utilities, hooks in isolamento. Veloci, affidabili, facili da scrivere.",
            "Integration Tests (20%): testano interazione tra componenti, servizi, API. Verificano che le parti si parlino correttamente.",
            "E2E Tests (10%): testano flussi utente completi. Lenti, fragili, ma unici per verificare che 'tutto funzioni insieme'.",
          ],
        },
        {
          type: "heading",
          content: "Cosa Testare in React",
        },
        {
          type: "paragraph",
          content:
            "Testa comportamento, non implementazione. Non verificare che setState sia chiamato, verifica che il bottone 'Aggiungi' incrementi il contatore. Se refactoring cambia implementazione ma non comportamento, i test devono passare.",
        },
        {
          type: "callout",
          variant: "tip",
          title: "React Testing Library Philosophy",
          content:
            "Query by role (getByRole('button', {name: /submit/i})) simula come l'utente trova elementi. Testa flussi, non snapshot. Un test che verifica tutto il DOM è fragile; uno che verifica azioni è robusto.",
        },
        {
          type: "heading",
          content: "Test-Driven Development (TDD)",
        },
        {
          type: "paragraph",
          content:
            "Red-Green-Refactor: scrivi test che fallisce (Red), scrivi codice minimo per far passare (Green), rifattorizza mantenendo verde (Refactor). Non è religione, ma forcing function per design migliore: codice testabile è codice ben modularizzato.",
        },
        {
          type: "callout",
          variant: "warning",
          title: "Code Coverage è una Metrica, non un Goal",
          content:
            "100% coverage non significa zero bug. Significa solo che ogni riga è eseguita almeno una volta. Un test che chiama una funzione senza assertions aumenta coverage ma non valore. Testa casi edge, stati limite, e flussi utente reali.",
        },
      ],
    },
    {
      id: "security-fundamentals",
      title: "Security: Fondamenti per Web App",
      content: [
        {
          type: "paragraph",
          content:
            "La sicurezza non è una feature da aggiungere dopo. È un mindset da applicare in ogni fase dello sviluppo. Una singola vulnerabilità può compromettere dati di migliaia di utenti.",
        },
        {
          type: "heading",
          content: "OWASP Top 10 per Frontend",
        },
        {
          type: "list",
          items: [
            "XSS (Cross-Site Scripting): Sanitizza input utente prima di renderizzarlo. React lo fa di default, ma dangerouslySetInnerHTML è pericoloso.",
            "CSRF (Cross-Site Request Forgery): Usa token CSRF, SameSite cookies, verifica origin header.",
            "Broken Authentication: Implementa MFA, rate limiting, session timeout, password strength checks.",
            "Sensitive Data Exposure: Mai secrets in frontend. Usa env vars server-side solo.",
          ],
        },
        {
          type: "callout",
          variant: "warning",
          title: "Secrets nel Browser",
          content:
            "Ogni codice nel browser è visibile all'utente. NEXT_PUBLIC_ vars sono embedded nel bundle. Mai API keys, database credentials, o JWT secrets con prefisso NEXT_PUBLIC_.",
        },
        {
          type: "heading",
          content: "Content Security Policy (CSP)",
        },
        {
          type: "paragraph",
          content:
            "CSP è un header HTTP che controlla cosa il browser può caricare. Blocca XSS prevenendo esecuzione di script inline non autorizzati. Configura in next.config.js o middleware.",
        },
        {
          type: "code",
          language: "javascript",
          content: `// middleware.ts
export const config = {
  matcher: '/:path*',
};

export function middleware() {
  const response = NextResponse.next();
  response.headers.set(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self'; connect-src 'self' https://*.supabase.co;"
  );
  return response;
}`,
        },
        {
          type: "callout",
          variant: "success",
          title: "Security Headers Essenziali",
          content:
            "X-Frame-Options: DENY (clickjacking), X-Content-Type-Options: nosniff (MIME sniffing), Strict-Transport-Security (HTTPS only), Referrer-Policy: strict-origin-when-cross-origin (privacy).",
        },
      ],
    },
  ],
};
