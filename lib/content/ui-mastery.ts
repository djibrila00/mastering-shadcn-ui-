import { Chapter } from "@/types";

export const uiMasteryChapter: Chapter = {
  id: "ui-mastery",
  title: "UI/UX Mastery",
  description:
    "Tecniche di design moderno, psicologia del layout e risorse per componenti Shadcn custom",
  icon: "Palette",
  sections: [
    {
      id: "design-principles",
      title: "Principi di Design Moderno",
      content: [
        {
          type: "paragraph",
          content:
            "Il design moderno non è solo estetica: è funzionalità, accessibilità, e psicologia applicate all'interfaccia. I principi che seguono sono la base di ogni grande prodotto digitale.",
        },
        {
          type: "heading",
          content: "1. Gerarchia Visiva",
        },
        {
          type: "paragraph",
          content:
            "L'occhio umano segue pattern prevedibili. Sfrutta la legge di Fitts (elementi importanti devono essere grandi e vicini) e la regola dei terzi. Titoli devono essere visivamente più forti del body text.",
        },
        {
          type: "code",
          language: "css",
          content: `/* Gerarchia con Tailwind */
<h1 className="text-4xl font-bold tracking-tight">
  Titolo Principale
</h1>
<p className="text-lg text-muted-foreground">
  Sottotitolo descrittivo meno prominente
</p>
<p className="text-base">
  Body text con contenuto dettagliato
</p>`,
        },
        {
          type: "heading",
          content: "2. Spazio Bianco (Negative Space)",
        },
        {
          type: "paragraph",
          content:
            "Il respiro tra elementi è così importante quanto gli elementi stessi. Spazio bianco generoso = percezione di qualità. Regola pratica: il padding interno di un container dovrebbe essere almeno il doppio del gap tra elementi.",
        },
        {
          type: "heading",
          content: "3. Consistenza",
        },
        {
          type: "paragraph",
          content:
            "Utilizza un design system coerente. Colori, spacing, tipografia, e componenti devono seguire regole predefinite. shadcn/ui è perfetto per questo: componenti già consistenti tra loro.",
        },
        {
          type: "heading",
          content: "4. Feedback Istantaneo",
        },
        {
          type: "paragraph",
          content:
            "Ogni azione utente deve produrre un risultato visibile entro 100ms. Loading states, hover effects, e toast notifications sono essenziali per perceived performance.",
        },
      ],
    },
    {
      id: "color-typography",
      title: "Colori e Tipografia",
      content: [
        {
          type: "paragraph",
          content:
            "La scelta di colori e font comunica più del contenuto stesso. Un sito con palette coerente e tipografia leggibile è percepito come più affidabile.",
        },
        {
          type: "heading",
          content: "Palette Shadcn/ui",
        },
        {
          type: "code",
          language: "css",
          content: `/* Default shadcn palette in globals.css */
:root {
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  --card: 0 0% 100%;
  --card-foreground: 222.2 84% 4.9%;
  --popover: 0 0% 100%;
  --popover-foreground: 222.2 84% 4.9%;
  --primary: 222.2 47.4% 11.2%;
  --primary-foreground: 210 40% 98%;
  --secondary: 210 40% 96.1%;
  --secondary-foreground: 222.2 47.4% 11.2%;
  --muted: 210 40% 96.1%;
  --muted-foreground: 215.4 16.3% 46.9%;
  --accent: 210 40% 96.1%;
  --accent-foreground: 222.2 47.4% 11.2%;
  --destructive: 0 84.2% 60.2%;
  --destructive-foreground: 210 40% 98%;
  --border: 214.3 31.8% 91.4%;
  --input: 214.3 31.8% 91.4%;
  --ring: 222.2 84% 4.9%;
}`,
        },
        {
          type: "callout",
          variant: "tip",
          title: "Generatore Palette",
          content:
            "Usa https://ui.shadcn.com/themes per generare palette custom. Esporta direttamente in formato CSS variables.",
        },
        {
          type: "heading",
          content: "Scala Tipografica",
        },
        {
          type: "paragraph",
          content:
            "Non usare valori arbitrari per font-size. Utilizza una scala modulare (spesso basata su 1.25 o 1.5 ratio).",
        },
        {
          type: "code",
          language: "css",
          content: `/* Scala tipografica 1.25 (Major Third) */
--font-size-xs: 0.75rem;    /* 12px */
--font-size-sm: 0.875rem;   /* 14px */
--font-size-base: 1rem;     /* 16px */
--font-size-lg: 1.125rem;   /* 18px */
--font-size-xl: 1.25rem;    /* 20px */
--font-size-2xl: 1.5rem;    /* 24px */
--font-size-3xl: 1.875rem;  /* 30px */
--font-size-4xl: 2.25rem;   /* 36px */`,
        },
      ],
    },
    {
      id: "resources",
      title: "Risorse Componenti Premium",
      content: [
        {
          type: "paragraph",
          content:
            "Oltre ai componenti base di shadcn/ui, esistono librerie e collezioni che offrono componenti più complessi e animati. Ecco le migliori risorse organizzate per categoria.",
        },
        {
          type: "heading",
          content: "🎨 UI Libraries",
        },
        {
          type: "list",
          items: [
            "shadcn-ui.com - Componenti base, accessibili, personalizzabili",
            "21st.dev - Componenti open source pronti per copia-incolla",
            "Magic UI - Componenti animati con Motion",
            "Aceternity UI - Componenti premium, molto animati",
            "Chadcn-ui extensions - Componenti community-contributed",
          ],
        },
        {
          type: "heading",
          content: "✨ Animazioni",
        },
        {
          type: "list",
          items: [
            "Framer Motion - Libreria React per animazioni dichiarative",
            "GSAP - Animazioni complesse, timeline-based",
            "Tailwind Animate - Classi utility per animazioni semplici",
            "Auto Animate - Animazioni automatiche per liste",
          ],
        },
        {
          type: "heading",
          content: "🎯 Icone",
        },
        {
          type: "list",
          items: [
            "Lucide React - Icone moderne, consistenti (usata in questo progetto)",
            "Heroicons - Icone di Tailwind Labs",
            "Phosphor Icons - Weight variants (thin, light, bold)",
            "Radix Icons - Icone ottimizzate per UI",
          ],
        },
        {
          type: "heading",
          content: "📐 Layout Patterns",
        },
        {
          type: "list",
          items: [
            "Bento Grid - Layout a griglia ispirato iOS widget",
            "Sidebar Layout - Pattern navigation moderno",
            "Dashboard Grid - Cards layout per analytics",
            "Split Pane - Editor-style layouts",
          ],
        },
      ],
    },
    {
      id: "responsive",
      title: "Design Responsivo",
      content: [
        {
          type: "paragraph",
          content:
            "Il design mobile-first non è più opzionale: è il 70%+ del traffico web. Approccio consigliato: progetta per mobile, espandi per desktop.",
        },
        {
          type: "code",
          language: "typescript",
          content: `// Pattern: Mobile-first con Tailwind
// Default = mobile, poi aggiungi breakpoint più grandi

function CardGrid() {
  return (
    <div className="grid 
      grid-cols-1        /* Mobile: 1 colonna */
      sm:grid-cols-2    /* Tablet: 2 colonne */
      lg:grid-cols-3    /* Desktop: 3 colonne */
      xl:grid-cols-4    /* Large: 4 colonne */
      gap-4
    ">
      {items.map(item => <Card key={item.id} {...item} />)}
    </div>
  );
}`,
        },
        {
          type: "heading",
          content: "Breakpoint Tailwind v4",
        },
        {
          type: "list",
          items: [
            "sm: 640px - Small tablets",
            "md: 768px - Tablets",
            "lg: 1024px - Desktop",
            "xl: 1280px - Large desktop",
            "2xl: 1536px - Extra large",
          ],
        },
        {
          type: "callout",
          variant: "warning",
          title: "Container Queries",
          content:
            "Per componenti riutilizzabili, considera Container Queries (@container) invece di Media Queries. Il componente si adatta al contenitore, non alla viewport.",
        },
      ],
    },
    {
      id: "accessibility",
      title: "Accessibilità (A11y)",
      content: [
        {
          type: "paragraph",
          content:
            "Una UI accessibile è una UI migliore per tutti. shadcn/ui è già accessibile, ma devi mantenere le pratiche quando customizzi.",
        },
        {
          type: "heading",
          content: "Requisiti Essenziali",
        },
        {
          type: "list",
          items: [
            "Contrasto colore minimo 4.5:1 per testo normale",
            "Focus states visibili per keyboard navigation",
            "Label associate a ogni input",
            "Alt text per immagini significative",
            "Semantic HTML (button vs a, h1-h6 corretti)",
          ],
        },
        {
          type: "code",
          language: "tsx",
          content: `// ❌ Non accessibile
<div onClick={handleClick}>Click me</div>

// ✅ Accessibile
<button 
  onClick={handleClick}
  className="focus-visible:ring-2 focus-visible:ring-offset-2"
>
  Click me
</button>`,
        },
        {
          type: "callout",
          variant: "success",
          title: "Test Accessibilità",
          content:
            "Usa axe DevTools (browser extension) per scansionare automaticamente le pagine. Lighthouse in Chrome DevTools include audit a11y.",
        },
      ],
    },
    {
      id: "design-systems-theory",
      title: "Design System: Teoria e Pratica",
      content: [
        {
          type: "paragraph",
          content:
            "Un design system non è una libreria di componenti. È un linguaggio visivo condiviso che garantisce coerenza, velocizza il development, e riduce il debito tecnico. shadcn/ui non è solo una UI library: è un punto di partenza per costruire il tuo design system.",
        },
        {
          type: "heading",
          content: "I 4 Pilastri di un Design System",
        },
        {
          type: "list",
          items: [
            "Tokens: colori, tipografia, spaziature, shadows. Le variabili fondamentali",
            "Componenti: elementi UI riutilizzabili costruiti sui tokens",
            "Pattern: combinazioni di componenti per flussi ricorrenti (form, navigation, data tables)",
            "Principi: le regole che guidano le decisioni di design (quando usare X vs Y)",
          ],
        },
        {
          type: "callout",
          variant: "info",
          title: "shadcn/ui come Foundation",
          content:
            "shadcn/ui fornisce componenti base ben progettati. Tu li copi nel tuo progetto e li personalizzi. Non sei vincolato a una libreria esterna: hai il controllo completo su stili e comportamenti.",
        },
        {
          type: "paragraph",
          content:
            "Il vero valore di un design system si vede nel tempo. Dopo 6 mesi, con 20+ pagine, senza un system coerente hai un patchwork di soluzioni diverse. Con un design system, ogni nuova pagina è velocissima da implementare.",
        },
        {
          type: "heading",
          content: "Documentazione è Essenziale",
        },
        {
          type: "paragraph",
          content:
            "Ogni componente deve avere: use cases (quando usarlo), props documentation, accessibility notes, do/don't examples. Senza documentazione, il design system diventa un cimitero di componenti dimenticati.",
        },
      ],
    },
    {
      id: "visual-hierarchy",
      title: "Gerarchia Visiva: Guidare l'Occhio dell'Utente",
      content: [
        {
          type: "paragraph",
          content:
            "Gli utenti non leggono, scansionano. La gerarchia visiva controlla cosa vedono prima, cosa dopo, cosa ignorano. È la differenza tra un'interfaccia chiara e una confusione.",
        },
        {
          type: "heading",
          content: "Strumenti di Gerarchia",
        },
        {
          type: "list",
          items: [
            "Dimensione: elementi più grandi attraggono più attenzione. H1 > H2 > body",
            "Peso: grassetto vs normale crea contrasto immediato",
            "Colore: il colore più saturo/tenue guida l'attenzione (usa con parsimonia)",
            "Spazio: whitespace intorno a un elemento lo isola e lo evidenzia",
            "Contrasto: differenza di luminosità tra elementi",
          ],
        },
        {
          type: "callout",
          variant: "warning",
          title: "Legge di Fitts",
          content:
            "Elementi importanti (CTA primari) devono essere più grandi e vicini al centro dello schermo. Più è piccolo e più è distante, più tempo ci mette l'utente a cliccare.",
        },
        {
          type: "heading",
          content: "Z-Pattern e F-Pattern",
        },
        {
          type: "paragraph",
          content:
            "Occhi occidentali scansionano in Z (alto-sinistra → alto-destra → basso-sinistra → basso-destra) o F (dall'alto verso il basso, leggendo solo le prime parole). Posiziona informazioni chiave lungo questi pattern.",
        },
        {
          type: "heading",
          content: "Riduzione del Carico Cognitivo",
        },
        {
          type: "paragraph",
          content:
            "Ogni elemento aggiunto aumenta il tempo di decisione. La regola di Hick: più opzioni = più tempo per decidere. Limita le scelte, raggruppa correlati, nascondi secondari. Un'interfaccia semplice sembra 'ovvia' perché richiede poco sforzo mentale.",
        },
      ],
    },
    {
      id: "microinteractions",
      title: "Microinterazioni: Il Dettaglio che Delizia",
      content: [
        {
          type: "paragraph",
          content:
            "Microinterazioni sono le piccole animazioni che succedono quando interagisci: un bottone che si accende, un checkmark che appare, un numero che conta. Sembrano dettagli, ma trasformano un'app funzionale in un'esperienza piacevole.",
        },
        {
          type: "heading",
          content: "Quando Sono Efficaci",
        },
        {
          type: "list",
          items: [
            "Feedback: conferma che l'azione è stata ricevuta (button click, form submit)",
            "Stato: mostra che qualcosa sta cambiando (loading, progress, upload)",
            "Transizione: guidano l'utente tra stati diversi (page transitions, modal open)",
            "Delight: sorprese piacevoli che creano emotional connection",
          ],
        },
        {
          type: "callout",
          variant: "tip",
          title: "Regole d'Oro",
          content:
            "Veloci (200-300ms), significative (serve uno scopo), coerenti (stesso comportamento ovunque), performanti (60fps sempre). Una microinterazione lenta è peggio di nessuna.",
        },
        {
          type: "paragraph",
          content:
            "shadcn/ui usa framer-motion per animazioni fluide. Basta aggiungere 'whileHover={{ scale: 1.02 }}' per un bottone che 'respira' al passaggio del mouse. Piccolo dettaglio, grande impatto percepito.",
        },
      ],
    },
    {
      id: "typography-mastery",
      title: "Tipografia: L'Arte del Testo Leggibile",
      content: [
        {
          type: "paragraph",
          content:
            "Il 95% del web è testo. Una tipografia ben progettata è invisibile: l'utente legge il contenuto senza notare il font. Una tipografia sbagliata è immediatamente evidente: stanchezza, difficoltà di lettura, percezione di 'amatoriale'.",
        },
        {
          type: "heading",
          content: "Scelta del Font",
        },
        {
          type: "list",
          items: [
            "Sans-serif per UI (Inter, Roboto, SF Pro): puliti, moderni, leggibili a schermo",
            "Serif per contenuto lungo (Merriweather, Georgia): tradizione, leggibilità alta per blocchi testo",
            "Monospace per codice (JetBrains Mono, Fira Code): allineamento caratteri, ligature",
            "Max 2 font per progetto: uno per headings, uno per body. Più font = confusione",
          ],
        },
        {
          type: "callout",
          variant: "tip",
          title: "Legge della Leggibilità",
          content:
            "Line height 1.5-1.6 per body text. Lunghezza riga 50-75 caratteri. Contrasto minimo 4.5:1 per testo normale, 7:1 per small text. Dimensione base minima 16px.",
        },
        {
          type: "heading",
          content: "Scale Tipografica",
        },
        {
          type: "paragraph",
          content:
            "Non scegliere font size a caso. Usa una scale matematica: 12, 14, 16, 18, 20, 24, 30, 36, 48, 60px. Ogni step è visibilmente diverente. shadcn/ui usa questa scale per text-xs, text-sm, text-base, text-lg, text-xl, ecc.",
        },
        {
          type: "heading",
          content: "Font Weight e Hierarchy",
        },
        {
          type: "paragraph",
          content:
            "Regular (400) per body, Medium (500) per enfasi leggere, Semibold (600) per headings, Bold (700) per call-to-action. Non usare weight sotto 400 (troppo sottili sono illeggibili) o sopra 700 (troppo pesanti urlano).",
        },
      ],
    },
    {
      id: "color-theory",
      title: "Color Theory: Psicologia e Applicazione",
      content: [
        {
          type: "paragraph",
          content:
            "I colori comunicano emozioni e significati inconsci. Rosso = urgenza/pericolo (cancellazioni). Verde = successo/conferma. Blu = trust/calm (banche, social). Giallo = attenzione/ottimismo.",
        },
        {
          type: "heading",
          content: "Sistema di Colori",
        },
        {
          type: "list",
          items: [
            "Primary: azioni principali, brand identity. Usa con parsimonia (20% dell'UI)",
            "Secondary: azioni alternative, meno importanti. Complementare al primary",
            "Neutral: grigi per testo, bordi, sfondi. 70% dell'UI dovrebbe essere neutro",
            "Semantic: red (error), green (success), yellow (warning), blue (info). Consistenti con convenzioni",
          ],
        },
        {
          type: "callout",
          variant: "warning",
          title: "Contrasto e Accessibilità",
          content:
            "Non progettare solo per schermi perfetti. Usa tool contrast checker. Il 8% dei maschi è daltonico (protanopia/deuteranopia). Testa con simulazioni. Mai affidarsi solo al colore per comunicare stato.",
        },
        {
          type: "heading",
          content: "Dark Mode Design",
        },
        {
          type: "paragraph",
          content:
            "Dark mode non è 'bianco su nero'. È 'grigio chiaro su grigio scuro'. Usa background #121212, non #000000. Riduci saturazione dei colori (il rosso brillante brucia gli occhi su sfondo scuro). Aumenta contrasto per text secondario.",
        },
        {
          type: "heading",
          content: "Generazione Palette",
        },
        {
          type: "paragraph",
          content:
            "Non inventare colori. Usa generatori basati su teoria: Coolors.co, ColorHunt, o genera da un'immagine brand. Mantieni HSL values (hue, saturation, lightness) per creare scale consistenti dello stesso colore.",
        },
      ],
    },
    {
      id: "whitespace-design",
      title: "Whitespace: Il Potere del Vuoto",
      content: [
        {
          type: "paragraph",
          content:
            "Whitespace (o negative space) non è 'spazio sprecato'. È un elemento attivo del design. Crea gruppi (elementi vicini appartengono insieme), enfatizza (isolare = importante), e migliora leggibilità.",
        },
        {
          type: "heading",
          content: "Legge della Prossimità",
        },
        {
          type: "paragraph",
          content:
            "Elementi vicini sono percepiti come correlati. Spazio maggiore tra gruppi che tra elementi del gruppo. Esempio: bottoni di un form sono vicini (4px), ma il form è distante dal footer (48px). Senza sforzo cognitivo, l'utente capisce la struttura.",
        },
        {
          type: "callout",
          variant: "tip",
          title: "Sistema di Spaziatura",
          content:
            "Usa scale consistente: 4, 8, 12, 16, 24, 32, 48, 64px. Non inventare valori intermedi. shadcn/ui usa questa scale (p-1 = 4px, p-2 = 8px, p-4 = 16px). Prevedibilità = coerenza.",
        },
        {
          type: "heading",
          content: "Macro e Micro Whitespace",
        },
        {
          type: "paragraph",
          content:
            "Macro whitespace: grande spazio tra sezioni, crea respiro, divide contenuto. Micro whitespace: spazio tra linee di testo, padding interno bottoni, gap tra icone e label. Entrambi essenziali, scale diverse.",
        },
        {
          type: "heading",
          content: "Container e Leggibilità",
        },
        {
          type: "paragraph",
          content:
            "Testo non deve mai occupare l'intera larghezza schermo. Max-width 65ch (circa 65 caratteri) per body text. Padding laterale minimo 16px su mobile, 24px su desktop. L'occhio perde la riga se il testo è troppo largo.",
        },
      ],
    },
    {
      id: "responsive-design-theory",
      title: "Responsive Design: Fluidità e Breakpoint",
      content: [
        {
          type: "paragraph",
          content:
            "Il responsive design non è 'desktop ridotto'. È 'esperienza ottimale per ogni dispositivo'. Mobile e desktop hanno pattern diversi: touch vs click, scroll verticale vs orizzontale, bandwidth, context d'uso.",
        },
        {
          type: "heading",
          content: "Mobile-First Approach",
        },
        {
          type: "paragraph",
          content:
            "Progetta per mobile prima, poi scala su. Mobile ha vincoli maggiori (spazio, touch target, performance). Se funziona su mobile, funzionerà ovunque. Se progetti desktop-first, spesso mobile è un afterthought rotto.",
        },
        {
          type: "heading",
          content: "Breakpoint come Cambi di Contenuto",
        },
        {
          type: "list",
          items: [
            "sm (640px): tablet portrait, sidebar diventa drawer",
            "md (768px): tablet landscape, 2-colonne diventa possibile",
            "lg (1024px): laptop, sidebar fissa, navigazione espansa",
            "xl (1280px): desktop, max-width container, spaziatura aumentata",
          ],
        },
        {
          type: "callout",
          variant: "warning",
          title: "Non Usare Troppi Breakpoint",
          content:
            "Il contenuto dovrebbe fluire fluidamente tra breakpoint. Se serve un breakpoint ogni 50px, il design è rigido. shadcn/ui usa 4 breakpoint standard. Container queries (nuovo in CSS) permettono componenti responsive indipendentemente dal viewport.",
        },
        {
          type: "heading",
          content: "Touch Targets e Usabilità Mobile",
        },
        {
          type: "paragraph",
          content:
            "Dita sono meno precise del mouse. Minimo 44x44px per touch targets (Apple HIG) o 48x48px (Material Design). Spazio tra elementi cliccabili per evitare tap accidentali. Gestures: swipe, pinch, long-press sono nativi su mobile.",
        },
      ],
    },
  ],
};
