import { Chapter } from "@/types";

export const navigationChapter: Chapter = {
  id: "navigation",
  title: "Navigazione Next.js",
  description:
    "Guida definitiva su App Router, Link, Hash Routing e gestione rotte dinamiche",
  icon: "Navigation",
  sections: [
    {
      id: "app-router-intro",
      title: "App Router vs Pages Router",
      content: [
        {
          type: "paragraph",
          content:
            "Next.js 13+ ha introdotto il nuovo App Router, una rivoluzione nel modo di pensare il routing React. A differenza del vecchio Pages Router, App Router sfrutta Server Components per performance superiori.",
        },
        {
          type: "heading",
          content: "Differenze Chiave",
        },
        {
          type: "code",
          language: "text",
          content: `PAGES ROUTER (Legacy):
- File in pages/ diventano route
- Tutto è Client Component
- getServerSideProps / getStaticProps
- Routing imperativo con router.push

APP ROUTER (Modern):
- File in app/ diventano route
- Server Components di default
- Data fetching diretto nei componenti
- Navigation dichiarativa con <Link>`,
        },
        {
          type: "callout",
          variant: "info",
          title: "Convivenza possibile",
          content:
            "Next.js supporta entrambi i router nella stessa app. La cartella pages/ coesiste con app/. Migrazione graduale possibile.",
        },
      ],
    },
    {
      id: "file-conventions",
      title: "File Conventions",
      content: [
        {
          type: "paragraph",
          content:
            "App Router usa file speciali con nomi riservati. Ognuno ha uno scopo specifico nel rendering della pagina.",
        },
        {
          type: "heading",
          content: "File Speciali",
        },
        {
          type: "list",
          items: [
            "page.tsx - UI della route (obbligatorio)",
            "layout.tsx - UI condivisa tra route figlie",
            "loading.tsx - UI durante caricamento dati",
            "error.tsx - UI quando c'è un errore",
            "not-found.tsx - UI per 404",
            "route.ts - API endpoint (senza UI)",
            "template.tsx - Layout che non preserva state",
          ],
        },
        {
          type: "code",
          language: "typescript",
          content: `// app/user-page/page.tsx
// Questo è un Server Component di default

import { createSupabaseServerClient } from '@/lib/supabase/server';

export default async function UserPage() {
  const supabase = await createSupabaseServerClient();
  
  // Fetch dati direttamente nel componente
  const { data: user } = await supabase.auth.getUser();
  
  return (
    <div>
      <h1>Welcome {user.data.user?.email}</h1>
    </div>
  );
}`,
        },
        {
          type: "callout",
          variant: "tip",
          title: "Server vs Client Components",
          content:
            "Di default, tutto in app/ è Server Component. Aggiungi 'use client' solo se usi hooks (useState, useEffect) o browser APIs (window, document).",
        },
      ],
    },
    {
      id: "dynamic-routes",
      title: "Rotte Dinamiche",
      content: [
        {
          type: "paragraph",
          content:
            "Le rotte dinamiche permettono URL parametrici come /blog/[slug] o /products/[id]. I parametri sono accessibili via props o generateStaticParams.",
        },
        {
          type: "code",
          language: "typescript",
          content: `// app/blog/[slug]/page.tsx

interface BlogPostProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogPost({ params }: BlogPostProps) {
  const { slug } = await params;
  
  // Usa slug per fetch dati
  const post = await fetchPost(slug);
  
  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </article>
  );
}

// Pre-genera pagine per post popolari
export async function generateStaticParams() {
  const posts = await fetchAllPosts();
  
  return posts.map((post) => ({
    slug: post.slug,
  }));
}`,
        },
        {
          type: "heading",
          content: "Catch-all Routes",
        },
        {
          type: "paragraph",
          content:
            "Usa [...slug] per catturare segmenti multipli. Esempio: app/docs/[...path]/page.tsx cattura /docs/getting-started, /docs/api/routes, etc.",
        },
        {
          type: "code",
          language: "typescript",
          content: `// app/docs/[...path]/page.tsx
interface DocsPageProps {
  params: Promise<{ path: string[] }>;
}

export default async function DocsPage({ params }: DocsPageProps) {
  const { path } = await params; // path è un array
  
  // path = ['getting-started'] per /docs/getting-started
  // path = ['api', 'routes'] per /docs/api/routes
  
  return <DocRenderer pathSegments={path} />;
}`,
        },
      ],
    },
    {
      id: "link-component",
      title: "Componente Link",
      content: [
        {
          type: "paragraph",
          content:
            "next/link è il modo corretto di navigare in Next.js. Fa prefetching automatico, gestisce la history, e ottimizza le performance.",
        },
        {
          type: "code",
          language: "tsx",
          content: `import Link from 'next/link';

// Navigazione base
<Link href="/about">About</Link>

// Con query params
<Link href="/search?q=nextjs">Search</Link>

// Route dinamica
<Link href={\`/blog/\${post.slug}\`}>
  {post.title}
</Link>

// Scroll to section (hash)
<Link href="#features">Jump to Features</Link>

// Disabilita prefetch per link rari
<Link href="/rare-page" prefetch={false}>
  Rare Page
</Link>`,
        },
        {
          type: "heading",
          content: "Active Links",
        },
        {
          type: "paragraph",
          content:
            "Per evidenziare il link corrente, combina usePathname con condizionale className. Richiede Client Component.",
        },
        {
          type: "code",
          language: "tsx",
          content: `'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const isActive = pathname === href;
  
  return (
    <Link 
      href={href}
      className={isActive ? 'text-primary font-bold' : 'text-muted-foreground'}
    >
      {children}
    </Link>
  );
}`,
        },
      ],
    },
    {
      id: "hash-routing",
      title: "Hash Routing e Scroll",
      content: [
        {
          type: "paragraph",
          content:
            "Per navigazione single-page con anchor links (come questa documentazione), usa hash routing. Next.js gestisce automaticamente lo scroll agli elementi con id corrispondente.",
        },
        {
          type: "code",
          language: "tsx",
          content: `// In page, aggiungi id agli elementi
<section id="intro">
  <h2>Introduzione</h2>
  <p>Contenuto...</p>
</section>

<section id="setup">
  <h2>Setup</h2>
  <p>Contenuto...</p>
</section>

// Navigation sidebar
<nav>
  <Link href="#intro">Introduzione</Link>
  <Link href="#setup">Setup</Link>
</nav>

// Smooth scroll CSS
html {
  scroll-behavior: smooth;
}`,
        },
        {
          type: "heading",
          content: "Programmatic Navigation",
        },
        {
          type: "paragraph",
          content:
            "Per navigazione imperativa (dopo form submit, ad esempio), usa useRouter hook.",
        },
        {
          type: "code",
          language: "tsx",
          content: `'use client';

import { useRouter } from 'next/navigation';

function Form() {
  const router = useRouter();
  
  async function handleSubmit(data: FormData) {
    await saveData(data);
    
    // Redirect dopo successo
    router.push('/success');
    
    // O refresh dati correnti
    router.refresh();
  }
  
  return <form onSubmit={handleSubmit}>...</form>;
}`,
        },
      ],
    },
    {
      id: "route-groups",
      title: "Route Groups e Layout",
      content: [
        {
          type: "paragraph",
          content:
            "I route groups (cartelle tra parentesi) permettono di organizzare il codice senza influenzare l'URL. Utile per layout condivisi e organizzazione logica.",
        },
        {
          type: "code",
          language: "text",
          content: `app/
├── (marketing)/           # Group: non aggiunge segmento URL
│   ├── layout.tsx        # Layout con hero/nav marketing
│   ├── page.tsx          # / (homepage)
│   └── about/
│       └── page.tsx      # /about
├── (dashboard)/          # Group: layout dashboard diverso
│   ├── layout.tsx        # Layout con sidebar
│   ├── dashboard/
│   │   └── page.tsx      # /dashboard
│   └── settings/
│       └── page.tsx      # /settings
└── api/                  # Route API separate
    └── ...`,
        },
        {
          type: "heading",
          content: "Nested Layouts",
        },
        {
          type: "paragraph",
          content:
            "Layout possono essere annidati. Un layout padre avvolge i layout figli. Esempio: layout root (html/body) → layout dashboard (sidebar) → pagina specifica.",
        },
        {
          type: "callout",
          variant: "success",
          title: "Pattern: Parallel Routes",
          content:
            "Per dashboard complesse, esplora @folder per parallel routes. Permettono di renderizzare più page.tsx simultaneamente nello stesso layout.",
        },
      ],
    },
    {
      id: "middleware",
      title: "Middleware e Protezione",
      content: [
        {
          type: "paragraph",
          content:
            "Middleware Next.js gira su Edge Runtime e può intercettare richieste prima che raggiungano le route. Perfetto per autenticazione, redirect, e header custom.",
        },
        {
          type: "code",
          language: "typescript",
          content: `// middleware.ts (nella root)

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('auth-token');
  
  // Proteggi route /user-page/*
  if (request.nextUrl.pathname.startsWith('/user-page')) {
    if (!token) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }
  
  return NextResponse.next();
}

// Configura quali route il middleware gestisce
export const config = {
  matcher: ['/user-page/:path*', '/api/protected/:path*'],
};`,
        },
        {
          type: "heading",
          content: "Redirect e Rewrite",
        },
        {
          type: "code",
          language: "typescript",
          content: `// Redirect permanente (301)
if (request.nextUrl.pathname === '/old-blog') {
  return NextResponse.redirect(new URL('/blog', request.url), 301);
}

// Rewrite (URL cambia visivamente, ma Next.js serve altra route)
if (request.nextUrl.pathname.startsWith('/docs')) {
  return NextResponse.rewrite(new URL('/documentation', request.url));
}`,
        },
      ],
    },
    {
      id: "url-design-theory",
      title: "Teoria del URL Design",
      content: [
        {
          type: "paragraph",
          content:
            "Gli URL sono l'interfaccia del web che gli utenti vedono più spesso. Un buon URL è: leggibile, memorizzabile, indicizzabile da Google, condivisibile. Il design degli URL è UX e SEO insieme.",
        },
        {
          type: "heading",
          content: "Principi di URL Design",
        },
        {
          type: "list",
          items: [
            "Usa parole, mai ID numerici opachi: /blog/nextjs-tutorial vs /post/12345",
            "Gerarchia logica: /products/electronics/laptops/macbook-pro",
            "Minuscolo e trattini: /about-us non /AboutUs né /about_us",
            "No query params per navigation: /products/page/2 non /products?page=2",
            "Versionamento API: /api/v1/users non /api/users",
          ],
        },
        {
          type: "callout",
          variant: "tip",
          title: "URL come Stato",
          content:
            "In app moderne, l'URL dovrebbe riflettere lo stato dell'app. Filtri, paginazione, modale aperto: tutto deve essere serializzabile nell'URL. Così l'utente può bookmark, condividere, e usare back/forward.",
        },
        {
          type: "heading",
          content: "SEO e URL",
        },
        {
          type: "paragraph",
          content:
            "Google usa l'URL per capire la struttura del sito. URL descrittivi = miglior ranking. Canonical URLs prevengono duplicate content. Redirect 301 (non 302) per pagine spostate preservano link juice.",
        },
      ],
    },
    {
      id: "routing-patterns",
      title: "Pattern di Routing Moderni",
      content: [
        {
          type: "paragraph",
          content:
            "Il routing è più di 'se l'URL è X, mostra Y'. Pattern moderni come parallel routes, intercepted routes, e route groups danno superpoteri al tuo routing.",
        },
        {
          type: "heading",
          content: "Parallel Routes (@folder)",
        },
        {
          type: "paragraph",
          content:
            "Permettono di renderizzare più pagine simultaneamente nello stesso layout. Esempio: dashboard con sidebar @team, @projects, @notifications che appaiono insieme. Ognuna ha la sua URL state, loading, error boundary.",
        },
        {
          type: "callout",
          variant: "info",
          title: "Intercepted Routes (.)",
          content:
            "Mostra una modale mentre cambia l'URL sottostante. Esempio: click su un post in feed apre modale, ma refresh della pagina mostra pagina detail standalone. UX moderna tipo Twitter/Instagram.",
        },
        {
          type: "heading",
          content: "Route Groups (folder)",
        },
        {
          type: "paragraph",
          content:
            "Raggruppano routes che condividono layout ma non segmento URL. Esempio: (marketing)/about, (marketing)/pricing condividono header marketing. (shop)/products usa header diverso. URL finali: /about, /pricing, /products.",
        },
      ],
    },
    {
      id: "page-load-progress",
      title: "Page Load Progress Bar",
      content: [
        {
          type: "paragraph",
          content:
            "Quando un'app ha molte pagine o caricamenti lenti, l'utente perde il feedback visivo. Una barra di progresso in cima alla pagina comunica che qualcosa sta succedendo, riducendo la percezione di attesa.",
        },
        {
          type: "heading",
          content: "Installazione",
        },
        {
          type: "code",
          language: "bash",
          content: "npm install nextjs-toploader",
        },
        {
          type: "heading",
          content: "Implementazione nel Layout",
        },
        {
          type: "paragraph",
          content:
            "Aggiungi il componente NextTopLoader nel tuo root layout. Si attiva automaticamente su ogni navigazione tra pagine.",
        },
        {
          type: "code",
          language: "tsx",
          content: `import NextTopLoader from "nextjs-toploader";

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <NextTopLoader
          color="#3b82f6"        // Colore della barra
          initialPosition={0.08}   // Posizione iniziale (8%)
          crawlSpeed={200}         // Velocità crescita
          height={3}               // Altezza in pixel
          crawl={true}             // Animazione continua
          showSpinner={false}      // Nascondi spinner
          easing="ease"            // Easing CSS
          speed={200}              // Velocità completamento
          shadow="0 0 10px #3b82f6" // Effetto glow
          zIndex={1600}            // Sopra tutto
        />
        {children}
      </body>
    </html>
  );
}`,
        },
        {
          type: "heading",
          content: "Personalizzazione",
        },
        {
          type: "list",
          items: [
            "Colore: usa il primary color del tuo brand per consistenza",
            "Altezza: 2-4px è lo standard. Troppo spessa distrae, troppo sottile non si nota",
            "Shadow: aggiungi un glow per look moderno (opzionale)",
            "ShowSpinner: disabilita se vuoi solo la barra, senza icona rotante",
          ],
        },
        {
          type: "callout",
          variant: "tip",
          title: "Alternative",
          content:
            "Se preferisci una soluzione più leggera, puoi usare NProgress con un custom event handler su router.events. Ma nextjs-toploader è più semplice e integrato con Next.js 13+.",
        },
        {
          type: "heading",
          content: "Quando NON usarla",
        },
        {
          type: "paragraph",
          content:
            "Se le tue pagine caricano istantaneamente (SSG pre-rendered), la progress bar apparirebbe e scomparirebbe troppo velocemente, creando flicker. Usala solo se hai caricamenti > 200ms o navigazione client-side pesante.",
        },
      ],
    },
    {
      id: "shadcn-sidebar",
      title: "Componente Sidebar di shadcn/ui",
      content: [
        {
          type: "paragraph",
          content:
            "shadcn/ui fornisce un componente Sidebar completo per creare navigazioni laterali sofisticate. Include supporto per gruppi, menu collassabili, badge, e temi chiaro/scuro automatici.",
        },
        {
          type: "heading",
          content: "Installazione",
        },
        {
          type: "code",
          language: "bash",
          content: "npx shadcn add sidebar",
        },
        {
          type: "heading",
          content: "Struttura Base",
        },
        {
          type: "code",
          language: "tsx",
          content: `import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

export function AppSidebar() {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          {/* Logo o titolo */}
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Navigazione</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                    <a href="/dashboard">
                      <Home />
                      <span>Dashboard</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          {/* User menu, settings */}
        </SidebarFooter>
      </Sidebar>
      <main>
        <SidebarTrigger />
        {children}
      </main>
    </SidebarProvider>
  );
}`,
        },
        {
          type: "heading",
          content: "Features Principali",
        },
        {
          type: "list",
          items: [
            "SidebarProvider: gestisce lo stato aperto/chiuso con persistenza in localStorage o cookies",
            "SidebarTrigger: pulsante hamburger per mobile o toggle per desktop",
            "SidebarMenuButton: gestisce automaticamente stati active, disabled, tooltip quando collassato",
            "SidebarGroup: raggruppa voci di menu con label opzionale",
            "SidebarRail: area ridotta visibile quando la sidebar è collassata",
          ],
        },
        {
          type: "heading",
          content: "Sidebar Collassabile",
        },
        {
          type: "paragraph",
          content:
            "Il componente supporta due modalità: sidebar (fissa laterale) e floating (mobile drawer). Quando collassata, mostra solo le icone con tooltip al hover. La larghezza si adatta automaticamente.",
        },
        {
          type: "code",
          language: "tsx",
          content: `// Controlla programmaticamente
const { toggleSidebar, open, setOpen } = useSidebar();

// Persistenza cookies (SSR-safe)
<SidebarProvider defaultOpen={false} open={open} onOpenChange={setOpen}>
  ...
</SidebarProvider>`,
        },
        {
          type: "callout",
          variant: "tip",
          title: "Custom Sidebar vs shadcn/ui",
          content:
            "Il componente Sidebar di shadcn/ui è perfetto per admin dashboard e app complesse. Per documentazione semplice, una sidebar custom (come quella di questo progetto) offre più controllo su animazioni e comportamento.",
        },
        {
          type: "heading",
          content: "Pattern Avanzati",
        },
        {
          type: "list",
          items: [
            "Nested menu: SidebarMenuButton con sottomenu accordion",
            "Badges: contatori notifiche su voci di menu",
            "Tooltips: automatiche quando sidebar è collassata",
            "Keyboard shortcuts: Cmd/Ctrl + B per toggle",
            "Mobile: Sheet component per drawer su schermi piccoli",
          ],
        },
      ],
    },
    {
      id: "browse-page",
      title: "Browse Page - Component Gallery",
      content: [
        {
          type: "paragraph",
          content:
            "La Browse Page è una galleria pubblica di componenti dove gli utenti possono cercare, filtrare, votare e copiare componenti nel proprio workspace. Include 50+ componenti shadcn pre-popolati.",
        },
        {
          type: "heading",
          content: "Overview",
        },
        {
          type: "paragraph",
          content:
            "La Browse Page permette agli utenti di: cercare componenti per nome/descrizione/tags, filtrare per categoria (shadcn, button, card, form, etc.), ordinare per: newest, oldest, most voted, least voted, votare componenti (con prevenzione duplicati), copiare qualsiasi componente pubblico nel proprio workspace.",
        },
        {
          type: "heading",
          content: "Tech Stack",
        },
        {
          type: "list",
          items: [
            "Framework: Next.js 14 (App Router)",
            "Database: Supabase (PostgreSQL)",
            "Auth: Supabase Auth",
            "UI: shadcn/ui v4 + Tailwind CSS v4",
            "State: React Hooks (useState, useEffect, useMemo)",
            "Icons: Lucide React (pattern data-icon)",
          ],
        },
        {
          type: "heading",
          content: "Database Schema",
        },
        {
          type: "paragraph",
          content:
            "La tabella component_votes traccia i voti con vincolo UNIQUE(user_id, component_id) per prevenire duplicati. La colonna likes_count nella tabella components è denormalizzata per sorting veloce.",
        },
        {
          type: "code",
          language: "sql",
          content: `CREATE TABLE IF NOT EXISTS component_votes (
    id SERIAL PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    component_id INTEGER NOT NULL REFERENCES components(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, component_id)
);

CREATE INDEX idx_component_votes_user_id ON component_votes(user_id);
CREATE INDEX idx_component_votes_component_id ON component_votes(component_id);`,
        },
        {
          type: "heading",
          content: "API Routes",
        },
        {
          type: "paragraph",
          content:
            "POST /api/components/vote - Vota un componente. DELETE /api/components/vote - Rimuovi voto. POST /api/components/copy - Copia componente nel workspace.",
        },
        {
          type: "heading",
          content: "shadcn/ui v4 Best Practices",
        },
        {
          type: "callout",
          variant: "warning",
          title: "Icon Pattern",
          content:
            "Usa il pattern data-icon per le icone dentro componenti shadcn. Mai aggiungere classi di sizing come h-4 w-4 alle icone dentro Button, Card, etc.",
        },
        {
          type: "code",
          language: "tsx",
          content: `// ✅ Corretto
<Button>
  <Copy data-icon="inline-start" />
  Copy
</Button>

// ❌ Sbagliato
<Copy className="h-4 w-4" />`,
        },
        {
          type: "heading",
          content: "Client-Side Filtering",
        },
        {
          type: "paragraph",
          content:
            "Tutti i componenti pubblici vengono fetchati una volta, poi filtrati client-side per UX più veloce. Trade-off: non scala a 10.000+ componenti (serve pagination).",
        },
        {
          type: "code",
          language: "tsx",
          content: `const filteredComponents = useMemo(() => {
  return components.filter((component) => {
    // Search, category, tag filtering...
  })
}, [components, searchQuery, selectedCategories, selectedTags])`,
        },
        {
          type: "heading",
          content: "Component Seeding",
        },
        {
          type: "paragraph",
          content:
            "Usa l'endpoint POST /api/seed-components per popolare il database con 13 componenti shadcn essenziali (Button, Card, Input, etc.) con codice TypeScript completo.",
        },
        {
          type: "heading",
          content: "Security & RLS",
        },
        {
          type: "paragraph",
          content:
            "Row Level Security policies: Users can view own components, Anyone can view public components, Users can create/delete own votes. Private components sono completamente nascosti dalla browse page.",
        },
        {
          type: "heading",
          content: "Performance Optimizations",
        },
        {
          type: "list",
          items: [
            "useMemo per filtering (previene re-filtering ad ogni render)",
            "Database indexes su is_public, likes_count, component_id",
            "Optimistic UI per voting (update UI prima della risposta API)",
            "Single fetch on load (riduce API calls)",
          ],
        },
        {
          type: "heading",
          content: "File Structure",
        },
        {
          type: "code",
          language: "text",
          content: `app/
├── api/components/
│   ├── vote/route.ts
│   └── copy/route.ts
├── browse/
│   ├── page.tsx
│   └── layout.tsx
components/
└── browse/
    ├── BrowseFilters.tsx
    ├── ComponentGrid.tsx
    ├── ComponentCard.tsx
    ├── SortSelector.tsx
    ├── VoteButton.tsx
    └── CopyButton.tsx`,
        },
        {
          type: "heading",
          content: "Troubleshooting",
        },
        {
          type: "list",
          items: [
            "Cannot find module date-fns: npm install date-fns",
            "Votes not counting: verifica tabella component_votes e RLS policies",
            "No components showing: esegui seeding o verifica is_public = true",
          ],
        },
        {
          type: "callout",
          variant: "tip",
          title: "Learning Resources",
          content:
            "Supabase RLS docs, React useMemo reference, shadcn/ui components docs, Optimistic UI patterns con TanStack Query.",
        },
      ],
    },
    {
      id: "global-search",
      title: "Global Search System",
      content: [
        {
          type: "paragraph",
          content:
            "Il Global Search System è una ricerca in stile Command Palette accessibile da qualsiasi pagina tramite navbar o shortcut da tastiera (⌘K / Ctrl+K). Cerca componenti e utenti in tempo reale.",
        },
        {
          type: "heading",
          content: "Features",
        },
        {
          type: "list",
          items: [
            "Real-time search con debounce 200ms",
            "Multi-entity search: Componenti + Utenti",
            "Visual categorization: gruppi separati per componenti e utenti",
            "Recent searches: persistenti in localStorage",
            "Keyboard navigation: frecce + enter",
            "Modern UI: shadcn/ui Command component",
          ],
        },
        {
          type: "heading",
          content: "Tech Stack",
        },
        {
          type: "list",
          items: [
            "UI: shadcn/ui Command component (Radix UI)",
            "State: React useState + useCallback + useEffect",
            "Storage: localStorage per recent searches",
            "Database: Supabase con ILIKE pattern matching",
            "Icons: Lucide React (standard shadcn)",
          ],
        },
        {
          type: "heading",
          content: "Debounced Search (200ms)",
        },
        {
          type: "code",
          language: "tsx",
          content: `useEffect(() => {
  const timer = setTimeout(() => {
    performSearch(query)
  }, 200)
  return () => clearTimeout(timer)
}, [query, performSearch])`,
        },
        {
          type: "heading",
          content: "Database Queries",
        },
        {
          type: "code",
          language: "sql",
          content: `-- Components (solo pubblici)
SELECT id, name, description, category
FROM components
WHERE is_public = true
  AND (name ILIKE '%term%' OR description ILIKE '%term%')
LIMIT 5;

-- Users
SELECT id, display_name, avatar_url
FROM profiles
WHERE display_name ILIKE '%term%'
LIMIT 5;`,
        },
        {
          type: "heading",
          content: "Keyboard Shortcuts",
        },
        {
          type: "list",
          items: [
            "⌘K / Ctrl+K: Toggle search dialog",
            "↑ / ↓: Navigate results",
            "Enter: Select result",
            "Escape: Close dialog",
          ],
        },
        {
          type: "heading",
          content: "Recent Searches",
        },
        {
          type: "paragraph",
          content:
            "Salvate in localStorage, max 5 elementi. Mostrate quando la query è vuota per accesso rapido.",
        },
        {
          type: "code",
          language: "tsx",
          content: `const [recentSearches, setRecentSearches] = useState<string[]>([])

// Save (max 5)
searches = [term, ...searches.filter((s) => s !== term)].slice(0, 5)
localStorage.setItem("recent-searches", JSON.stringify(searches))`,
        },
        {
          type: "heading",
          content: "UI/UX Best Practices",
        },
        {
          type: "callout",
          variant: "warning",
          title: "Icon Pattern shadcn v4",
          content: "Usa size-* per dimensioni icone. Mai h-4 w-4.",
        },
        {
          type: "code",
          language: "tsx",
          content: `// ✅ Corretto
<Search className="size-4 text-muted-foreground" />

// ❌ Sbagliato
<Search className="h-4 w-4" />`,
        },
        {
          type: "heading",
          content: "How to Extend",
        },
        {
          type: "paragraph",
          content:
            "Per aggiungere nuove entità (es. Collections): 1) Aggiorna SearchResult interface, 2) Aggiungi query database, 3) Aggiungi CommandGroup, 4) Aggiungi navigazione.",
        },
        {
          type: "heading",
          content: "File Structure",
        },
        {
          type: "code",
          language: "text",
          content: `components/
├── NavBar.tsx              # Parent component, ⌘K handler
├── SearchCommand.tsx       # Search logic & UI
└── ui/
    └── command.tsx         # shadcn Command component`,
        },
        {
          type: "heading",
          content: "Troubleshooting",
        },
        {
          type: "list",
          items: [
            "Search not working: verifica Supabase connection e RLS policies",
            "Keyboard shortcut not working: controlla event listener e preventDefault",
            "Recent searches not persisting: verifica localStorage",
            "Performance issues: aumenta debounce o diminuisci limit",
          ],
        },
      ],
    },
  ],
};
