import { Metadata } from "next";
import {
  Sparkles,
  Smartphone,
  Globe,
  Layout,
  Palette,
  Boxes,
  ExternalLink,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Inspirazione - Risorse",
  description: "Siti di design per trovare inspirazione per i tuoi progetti",
};

interface DesignResource {
  name: string;
  url: string;
  description: string;
  category: "mobile" | "web" | "landing" | "ui" | "systems" | "animation";
}

const resources: DesignResource[] = [
  // Mobile Apps
  {
    name: "Mobbin",
    url: "https://mobbin.com",
    description:
      "Libreria di screen mobile apps. Esplora flows di onboarding, checkout, profile. iOS e Android.",
    category: "mobile",
  },
  {
    name: "Screenlane",
    url: "https://screenlane.com",
    description:
      "Screen mobile apps organizzati per componenti. Cerca 'login', 'feed', 'search'.",
    category: "mobile",
  },
  {
    name: "UI Sources",
    url: "https://uisources.com",
    description:
      "Real app screenshots con focus su UX flows. Onboarding, empty states, errors.",
    category: "mobile",
  },
  // Web Design
  {
    name: "Awwwards",
    url: "https://www.awwwards.com",
    description:
      "I migliori siti web del mondo. Votati dalla community. Trends e innovazioni.",
    category: "web",
  },
  {
    name: "SiteInspire",
    url: "https://www.siteinspire.com",
    description:
      "Galleria siti web curata. Filtra per style, type, subject. Qualità molto alta.",
    category: "web",
  },
  {
    name: "Minimal Gallery",
    url: "https://minimal.gallery",
    description:
      "Design minimalista. Siti puliti, tipografia eccellente, whitespace usato bene.",
    category: "web",
  },
  {
    name: "HTTPster",
    url: "https://httpster.net",
    description:
      "Siti web con personalità. Non corporate, più creativi e sperimentali.",
    category: "web",
  },
  // Landing Pages
  {
    name: "Land Book",
    url: "https://land-book.com",
    description:
      "Landing page designs. CTA, hero sections, pricing tables. Conversion focused.",
    category: "landing",
  },
  {
    name: "Lapa Ninja",
    url: "https://www.lapa.ninja",
    description:
      "Landing page templates e examples. Free resources per startup.",
    category: "landing",
  },
  {
    name: "Page Collective",
    url: "https://pagecollective.com",
    description:
      "Curated landing pages. SaaS, apps, products. Annotazioni su cosa funziona.",
    category: "landing",
  },
  // UI Patterns
  {
    name: "UI Patterns",
    url: "https://ui-patterns.com",
    description:
      "Pattern ricorrenti in UI design. Problems e solutions documentati.",
    category: "ui",
  },
  {
    name: "PatternPad",
    url: "https://patternpad.com",
    description:
      "Patterns SVG gratuiti per backgrounds. Customizzabili, export in vari formati.",
    category: "ui",
  },
  {
    name: "LogoSystem",
    url: "https://logosystem.co",
    description:
      "Inspirazione per logos. Sistemi di design coerenti per brand identity.",
    category: "ui",
  },
  // Design Systems
  {
    name: "Design Systems Repo",
    url: "https://designsystemsrepo.com",
    description:
      "Collezione di design systems pubblici. Polaris, Carbon, Material Design.",
    category: "systems",
  },
  {
    name: "Storybook Design Systems",
    url: "https://storybook.js.org/showcase",
    description:
      "Design systems documentati con Storybook. Vedi come grandi team organizzano componenti.",
    category: "systems",
  },
  {
    name: "ADELE",
    url: "https://adele.uxpin.com",
    description:
      "UXPin's repository di design systems. Data, componenti, patterns.",
    category: "systems",
  },
  // Animation
  {
    name: "UI8",
    url: "https://ui8.net",
    description:
      "Risorse design premium. UI kits, icons, illustrations. Alcuni gratuiti.",
    category: "animation",
  },
  {
    name: "Codrops",
    url: "https://tympanus.net/codrops",
    description:
      "Tutorials e demos di animazioni web. CSS, WebGL, creative coding.",
    category: "animation",
  },
  {
    name: "Awwwards Collections",
    url: "https://www.awwwards.com/websites",
    description:
      "Categorie specifiche: minimal, e-commerce, portfolio, experimental.",
    category: "animation",
  },
  {
    name: "Dribbble",
    url: "https://dribbble.com",
    description:
      "Community design. UI shots, animations, branding. Daily inspiration feed.",
    category: "ui",
  },
  {
    name: "Behance",
    url: "https://www.behance.net",
    description: "Portfolio Adobe. Progetti completi, case studies, branding.",
    category: "web",
  },
  {
    name: "One Page Love",
    url: "https://onepagelove.com",
    description: "Single page websites inspiration. Landing pages, portfolios.",
    category: "landing",
  },
  {
    name: "Refero",
    url: "https://refero.design",
    description:
      "Design references organizzate. Analizza pattern di grandi brand.",
    category: "mobile",
  },
  {
    name: "Good Web Design",
    url: "https://www.goodweb.design",
    description:
      "Curated web designs. Categorie per industria, style, feature.",
    category: "web",
  },
  {
    name: "Godly Website",
    url: "https://godly.website",
    description:
      "Best web design in the world. Qualità altissima, veramente godly.",
    category: "web",
  },
  {
    name: "Dark Mode Design",
    url: "https://www.darkmodedesign.com",
    description:
      "Dark mode design inspiration. Siti con tema scuro ben eseguito.",
    category: "ui",
  },
  {
    name: "SaasFrame",
    url: "https://www.saasframe.io",
    description: "SaaS design inspiration. Landing pages, dashboards, pricing.",
    category: "landing",
  },
];

const categoryConfig = {
  mobile: {
    icon: Smartphone,
    label: "Mobile Apps",
    color: "#8b5cf6", // violet
    bgColor: "bg-violet-500/10",
    hoverBg: "group-hover:bg-violet-500/20",
    iconColor: "text-violet-500",
  },
  web: {
    icon: Globe,
    label: "Web Design",
    color: "#3b82f6", // blue
    bgColor: "bg-blue-500/10",
    hoverBg: "group-hover:bg-blue-500/20",
    iconColor: "text-blue-500",
  },
  landing: {
    icon: Layout,
    label: "Landing Pages",
    color: "#f97316", // orange
    bgColor: "bg-orange-500/10",
    hoverBg: "group-hover:bg-orange-500/20",
    iconColor: "text-orange-500",
  },
  ui: {
    icon: Palette,
    label: "UI Patterns",
    color: "#ec4899", // pink
    bgColor: "bg-pink-500/10",
    hoverBg: "group-hover:bg-pink-500/20",
    iconColor: "text-pink-500",
  },
  systems: {
    icon: Boxes,
    label: "Design Systems",
    color: "#10b981", // emerald
    bgColor: "bg-emerald-500/10",
    hoverBg: "group-hover:bg-emerald-500/20",
    iconColor: "text-emerald-500",
  },
  animation: {
    icon: Sparkles,
    label: "Animation & Effects",
    color: "#f59e0b", // amber
    bgColor: "bg-amber-500/10",
    hoverBg: "group-hover:bg-amber-500/20",
    iconColor: "text-amber-500",
  },
};

export default function InspirazionePage() {
  const grouped = resources.reduce(
    (acc, resource) => {
      if (!acc[resource.category]) acc[resource.category] = [];
      acc[resource.category].push(resource);
      return acc;
    },
    {} as Record<DesignResource["category"], DesignResource[]>,
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-pink-500/10 rounded-lg">
            <Sparkles className="h-8 w-8 text-pink-500" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Inspirazione</h1>
            <p className="text-muted-foreground">
              Siti per trovare idee e references
            </p>
          </div>
        </div>
        <p className="text-lg leading-relaxed max-w-3xl">
          Il design non si inventa dal nulla. Si parte da ciò che esiste, si
          analizza cosa funziona, si adatta al proprio contesto. Questi siti
          sono la mia palestra quotidiana.
        </p>
      </div>

      {/* Categories */}
      {(Object.keys(grouped) as DesignResource["category"][]).map(
        (category) => {
          const config = categoryConfig[category];
          const Icon = config.icon;
          return (
            <section key={category} className="space-y-4">
              <div className="flex items-center gap-3">
                <div
                  className={`p-2 rounded-lg ${config.bgColor} ${config.hoverBg} transition-colors`}
                >
                  <Icon className={`h-5 w-5 ${config.iconColor}`} />
                </div>
                <h2
                  className="text-xl font-semibold"
                  style={{ color: config.color }}
                >
                  {config.label}
                </h2>
                <Badge
                  variant="secondary"
                  className="ml-auto"
                  style={{
                    backgroundColor: `${config.color}20`,
                    color: config.color,
                    borderColor: `${config.color}40`,
                  }}
                >
                  {grouped[category].length} siti
                </Badge>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {grouped[category].map((resource) => (
                  <a
                    key={resource.name}
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group"
                  >
                    <Card className="h-full hover:border-primary/50 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5">
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <CardTitle className="text-lg group-hover:text-primary transition-colors">
                            {resource.name}
                          </CardTitle>
                          <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </CardHeader>
                      <CardContent>
                        <CardDescription className="text-sm leading-relaxed">
                          {resource.description}
                        </CardDescription>
                      </CardContent>
                    </Card>
                  </a>
                ))}
              </div>
            </section>
          );
        },
      )}

      {/* Tips */}
      <div className="bg-muted rounded-lg p-6 space-y-3">
        <h3 className="font-semibold">Come usare l&apos;inspirazione</h3>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li>
            • <strong>Non copiare</strong> - Prendi l&apos;idea, adattala al tuo
            contesto.
          </li>
          <li>
            • <strong>Salva references</strong> - Crea una cartella con
            screenshot di elementi che ti piacciono.
          </li>
          <li>
            • <strong>Analizza patterns</strong> - Chiediti: perché funziona?
            Cosa comunica?
          </li>
          <li>
            • <strong>Mescola fonti</strong> - Prendi typography da un sito,
            colori da un altro, layout da un terzo.
          </li>
        </ul>
      </div>
    </div>
  );
}
