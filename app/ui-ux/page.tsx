import { Metadata } from "next";
import { Palette, Layout, Layers, Sparkles, Box, Component, ExternalLink } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "UI/UX Libraries - Risorse",
  description: "Le migliori librerie di componenti React per costruire interfacce moderne",
};

interface UILibrary {
  name: string;
  url: string;
  description: string;
  category: "shadcn" | "animation" | "blocks" | "specialized" | "icons" | "charts";
  shadcnBased: boolean;
  free: boolean;
}

const libraries: UILibrary[] = [
  // shadcn/ui Based
  {
    name: "shadcn/ui",
    url: "https://ui.shadcn.com",
    description: "Componenti riutilizzabili. Copia il codice, personalizza stili. Non una dipendenza, ma un pattern.",
    category: "shadcn",
    shadcnBased: true,
    free: true,
  },
  {
    name: "Aceternity UI",
    url: "https://ui.aceternity.com",
    description: "Componenti animati spettacolari. Hero sections, 3D effects, parallax. shadcn/ui + Framer Motion.",
    category: "animation",
    shadcnBased: true,
    free: true,
  },
  {
    name: "Magic UI",
    url: "https://magicui.design",
    description: "150+ animated components. Text effects, particles, spotlight. Sempre shadcn/ui based.",
    category: "animation",
    shadcnBased: true,
    free: true,
  },
  {
    name: "Motion Primitives",
    url: "https://motion-primitives.com",
    description: "Componenti motion per shadcn/ui. Dialog, popover, sheet con animazioni fluide.",
    category: "animation",
    shadcnBased: true,
    free: true,
  },
  {
    name: "21st.dev",
    url: "https://21st.dev",
    description: "Marketplace di componenti shadcn/ui. Creati dalla community, pronti all'uso.",
    category: "blocks",
    shadcnBased: true,
    free: true,
  },
  {
    name: "Shadcn UI Blocks",
    url: "https://shadcn-ui-blocks.com",
    description: "Collection di page sections, layouts, e componenti composti. Copy-paste ready.",
    category: "blocks",
    shadcnBased: true,
    free: true,
  },
  {
    name: "Taxonomy",
    url: "https://tx.shadcn.com",
    description: "App template open source da shadcn. Next.js 13, auth, billing, dashboard. Reference.",
    category: "blocks",
    shadcnBased: true,
    free: true,
  },
  // Animation Libraries
  {
    name: "Framer Motion",
    url: "https://www.framer.com/motion",
    description: "Library React per animazioni. Declarative API, gestures, layout animations.",
    category: "animation",
    shadcnBased: false,
    free: true,
  },
  {
    name: "GSAP",
    url: "https://greensock.com/gsap",
    description: "GreenSock Animation Platform. Animazioni web professionali. Performance eccellente.",
    category: "animation",
    shadcnBased: false,
    free: true,
  },
  {
    name: "React Spring",
    url: "https://www.react-spring.dev",
    description: "Spring-physics based animations. Naturale, fisica realistica.",
    category: "animation",
    shadcnBased: false,
    free: true,
  },
  {
    name: "Lottie",
    url: "https://airbnb.io/lottie",
    description: "Animazioni After Effects per web. JSON-based, scalabili, performanti.",
    category: "animation",
    shadcnBased: false,
    free: true,
  },
  // Component Blocks
  {
    name: "Tailwind UI",
    url: "https://tailwindui.com",
    description: "Componenti premium di Tailwind Labs. Esempi ufficiali, qualità garantita.",
    category: "blocks",
    shadcnBased: false,
    free: false,
  },
  {
    name: "HyperUI",
    url: "https://www.hyperui.dev",
    description: "Collection gratuita Tailwind components. Marketing, e-commerce, application UI.",
    category: "blocks",
    shadcnBased: false,
    free: true,
  },
  {
    name: "Meraki UI",
    url: "https://merakiui.com",
    description: "Components Tailwind responsive. Mobile-first, dark mode support.",
    category: "blocks",
    shadcnBased: false,
    free: true,
  },
  // Specialized
  {
    name: "Tremor",
    url: "https://www.tremor.so",
    description: "React components per dashboards. Charts, KPI cards, layouts. shadcn/ui style.",
    category: "specialized",
    shadcnBased: true,
    free: true,
  },
  {
    name: "React Email",
    url: "https://react.email",
    description: "Componenti per email HTML. Outlook, Gmail, Apple Mail compatibili.",
    category: "specialized",
    shadcnBased: false,
    free: true,
  },
  {
    name: "React Terminal",
    url: "https://github.com/rohanchandra/react-terminal",
    description: "Terminal emulator React. Effetto hacker per landing pages.",
    category: "specialized",
    shadcnBased: false,
    free: true,
  },
  // Charts
  {
    name: "Recharts",
    url: "https://recharts.org",
    description: "Charts React componibile. Line, area, bar, pie. D3-based, facile da usare.",
    category: "charts",
    shadcnBased: false,
    free: true,
  },
  {
    name: "Victory",
    url: "https://formidable.com/open-source/victory",
    description: "React charting ecosystem. Cross-platform (web, mobile). Altamente customizzabile.",
    category: "charts",
    shadcnBased: false,
    free: true,
  },
  {
    name: "ApexCharts",
    url: "https://apexcharts.com",
    description: "Modern JS charts. Animazioni, interattività, export. Wrapper React disponibile.",
    category: "charts",
    shadcnBased: false,
    free: true,
  },
  // Icons
  {
    name: "Lucide",
    url: "https://lucide.dev",
    description: "Icone moderne, pulite. Fork di Feather Icons. 1000+ icone, React/Next support.",
    category: "icons",
    shadcnBased: false,
    free: true,
  },
  {
    name: "Phosphor Icons",
    url: "https://phosphoricons.com",
    description: "Icone flessibili con pesi diversi (thin, light, bold, fill). 7000+ icone.",
    category: "icons",
    shadcnBased: false,
    free: true,
  },
  {
    name: "Tabler Icons",
    url: "https://tabler-icons.io",
    description: "4500+ icone SVG open source. Outline style, pixel-perfect.",
    category: "icons",
    shadcnBased: false,
    free: true,
  },
];

const categoryIcons = {
  shadcn: Box,
  animation: Sparkles,
  blocks: Layout,
  specialized: Component,
  charts: Layers,
  icons: Palette,
};

const categoryLabels = {
  shadcn: "shadcn/ui Ecosystem",
  animation: "Animation & Motion",
  blocks: "Component Blocks",
  specialized: "Specialized",
  charts: "Charts & Data Viz",
  icons: "Icon Libraries",
};

export default function UIUXPage() {
  const grouped = libraries.reduce((acc, lib) => {
    if (!acc[lib.category]) acc[lib.category] = [];
    acc[lib.category].push(lib);
    return acc;
  }, {} as Record<UILibrary["category"], UILibrary[]>);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-amber-500/10 rounded-lg">
            <Palette className="h-8 w-8 text-amber-500" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">UI/UX Libraries</h1>
            <p className="text-muted-foreground">
              Le migliori librerie componenti React
            </p>
          </div>
        </div>
        <p className="text-lg leading-relaxed max-w-3xl">
          L&apos;ecosistema React è ricco di librerie UI. shadcn/ui ha cambiato il gioco: 
          non installi dipendenze, copi il codice. E intorno a shadcn è nato un ecosistema 
          di componenti animati e specializzati.
        </p>
      </div>

      {/* Categories */}
      {(Object.keys(grouped) as UILibrary["category"][]).map((category) => {
        const Icon = categoryIcons[category];
        return (
          <section key={category} className="space-y-4">
            <div className="flex items-center gap-2">
              <Icon className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-semibold">{categoryLabels[category]}</h2>
              <Badge variant="secondary">{grouped[category].length}</Badge>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {grouped[category].map((lib) => (
                <a
                  key={lib.name}
                  href={lib.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group"
                >
                  <Card className="h-full hover:border-primary/50 transition-colors">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-lg group-hover:text-primary transition-colors">
                          {lib.name}
                        </CardTitle>
                        <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <div className="flex items-center gap-2 mt-1 flex-wrap">
                        <Badge variant={lib.free ? "default" : "secondary"}>
                          {lib.free ? "Gratuito" : "Premium"}
                        </Badge>
                        {lib.shadcnBased && (
                          <Badge variant="outline">shadcn/ui</Badge>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-sm leading-relaxed">
                        {lib.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </a>
              ))}
            </div>
          </section>
        );
      })}

      {/* Tips */}
      <div className="bg-muted rounded-lg p-6 space-y-3">
        <h3 className="font-semibold">Come Scegliere</h3>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li>• <strong>shadcn/ui first</strong> - Inizia con componenti base, personalizza stili.</li>
          <li>• <strong>Copia, non installa</strong> - Il pattern shadcn ti dà controllo totale.</li>
          <li>• <strong>Animazioni dopo</strong> - Aggiungi Framer Motion solo dove serve UX.</li>
          <li>• <strong>Consistenza</strong> - Non mixare troppe librerie. Stesso design language.</li>
          <li>• <strong>Performance</strong> - Controlla bundle size prima di aggiungere dipendenze.</li>
        </ul>
      </div>
    </div>
  );
}
