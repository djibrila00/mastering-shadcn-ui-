import { Metadata } from "next";
import {
  BookOpen,
  FileText,
  Users,
  GraduationCap,
  Newspaper,
  Video,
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
  title: "Apprendimento - Risorse",
  description:
    "Documentazione, blog, corsi e community per imparare sviluppo web",
};

interface LearningResource {
  name: string;
  url: string;
  description: string;
  category:
    | "docs"
    | "blogs"
    | "communities"
    | "courses"
    | "newsletters"
    | "youtube";
  free: boolean;
}

const resources: LearningResource[] = [
  // Official Docs
  {
    name: "Next.js Documentation",
    url: "https://nextjs.org/docs",
    description:
      "Documentazione ufficiale completa. App Router, Server Components, caching. La fonte primaria.",
    category: "docs",
    free: true,
  },
  {
    name: "React Documentation",
    url: "https://react.dev",
    description:
      "Nuova doc interattiva di React. Hooks, Server Components, patterns moderni.",
    category: "docs",
    free: true,
  },
  {
    name: "MDN Web Docs",
    url: "https://developer.mozilla.org",
    description:
      "Bibbia del web development. HTML, CSS, JavaScript reference completo. Mozilla.",
    category: "docs",
    free: true,
  },
  {
    name: "TypeScript Handbook",
    url: "https://www.typescriptlang.org/docs/handbook/intro.html",
    description: "Guida ufficiale TypeScript. Dalle basi ai type avanzati.",
    category: "docs",
    free: true,
  },
  {
    name: "Tailwind CSS Docs",
    url: "https://tailwindcss.com/docs",
    description:
      "Utility-first CSS framework. Ricerca veloce, esempi interattivi.",
    category: "docs",
    free: true,
  },
  {
    name: "shadcn/ui Documentation",
    url: "https://ui.shadcn.com/docs",
    description:
      "Componenti replicabili. Installazione, theming, customization.",
    category: "docs",
    free: true,
  },
  {
    name: "Supabase Docs",
    url: "https://supabase.com/docs",
    description:
      "Backend-as-a-service open source. Auth, database, realtime, storage.",
    category: "docs",
    free: true,
  },
  // Blogs
  {
    name: "Vercel Blog",
    url: "https://vercel.com/blog",
    description:
      "Articoli su Next.js, performance, web platform. Qualità altissima.",
    category: "blogs",
    free: true,
  },
  {
    name: "Josh Comeau",
    url: "https://www.joshwcomeau.com",
    description:
      "Tutorial interattivi su CSS e React. Animazioni, gradients, flexbox. Bellissimi.",
    category: "blogs",
    free: true,
  },
  {
    name: "Lee Robinson",
    url: "https://leerob.com/blog",
    description:
      "Lead Developer Advocate Vercel. Next.js patterns, best practices.",
    category: "blogs",
    free: true,
  },
  {
    name: "Kent C. Dodds",
    url: "https://kentcdodds.com/blog",
    description:
      "Testing, React patterns, EpicWeb.dev. Insegnante eccezionale.",
    category: "blogs",
    free: true,
  },
  {
    name: "Web.dev",
    url: "https://web.dev",
    description:
      "Blog Google su web platform. Core Web Vitals, performance, capabilities.",
    category: "blogs",
    free: true,
  },
  {
    name: "CSS-Tricks",
    url: "https://css-tricks.com",
    description:
      "Almanacco CSS, articoli, snippets. Istituzione del web design.",
    category: "blogs",
    free: true,
  },
  // Communities
  {
    name: "Reddit r/webdev",
    url: "https://www.reddit.com/r/webdev/",
    description:
      "Community sviluppatori web. Showcases, discussions, career advice.",
    category: "communities",
    free: true,
  },
  {
    name: "DEV Community",
    url: "https://dev.to",
    description:
      "Blog platform per developers. Articoli pratici, community engagement.",
    category: "communities",
    free: true,
  },
  {
    name: "Indie Hackers",
    url: "https://www.indiehackers.com",
    description:
      "Costruire business indie. SaaS, monetizzazione, crescita bootstrapped.",
    category: "communities",
    free: true,
  },
  {
    name: "Discord Reactiflux",
    url: "https://www.reactiflux.com",
    description:
      "Community Discord React. Canali per help, jobs, show-and-tell.",
    category: "communities",
    free: true,
  },
  // Courses
  {
    name: "EpicWeb.dev",
    url: "https://www.epicweb.dev",
    description:
      "Corsi Kent C. Dodds. Full Stack professional, testing, workshops.",
    category: "courses",
    free: false,
  },
  {
    name: "Total TypeScript",
    url: "https://www.totaltypescript.com",
    description:
      "Matt Pocock. TypeScript da zero a advanced. Pattern, generics, type guards.",
    category: "courses",
    free: false,
  },
  {
    name: "UI.dev",
    url: "https://ui.dev",
    description:
      "Corsi Tyler McGinnis. React, Router, Query, Advanced Patterns.",
    category: "courses",
    free: false,
  },
  {
    name: "Scrimba",
    url: "https://scrimba.com",
    description:
      "Corsi interattivi. Code direttamente nel browser. Frontend Path gratis.",
    category: "courses",
    free: true,
  },
  // Newsletters
  {
    name: "Bytes.dev",
    url: "https://bytes.dev",
    description:
      "Newsletter UI.dev. JavaScript/React news. Umorismo + qualità.",
    category: "newsletters",
    free: true,
  },
  {
    name: "Frontend Focus",
    url: "https://frontendfoc.us",
    description:
      "Weekly frontend news. CSS, JS, tools, tutorials. Curata bene.",
    category: "newsletters",
    free: true,
  },
  {
    name: "JavaScript Weekly",
    url: "https://javascriptweekly.com",
    description: "La newsletter JS più popolare. News, articles, tools, jobs.",
    category: "newsletters",
    free: true,
  },
  {
    name: "React Newsletter",
    url: "https://reactnewsletter.com",
    description: "Newsletter React specifica. Hooks, patterns, libraries.",
    category: "newsletters",
    free: true,
  },
  // YouTube
  {
    name: "Fireship",
    url: "https://www.youtube.com/@Fireship",
    description:
      "Video veloci (100 sec) su tech. Concepti complessi in poco tempo.",
    category: "youtube",
    free: true,
  },
  {
    name: "Web Dev Simplified",
    url: "https://www.youtube.com/@WebDevSimplified",
    description:
      "Kyle. Spiegazioni chiare di concepti complessi. React, JS, CSS.",
    category: "youtube",
    free: true,
  },
  {
    name: "Theo - t3.gg",
    url: "https://www.youtube.com/@t3dotgg",
    description:
      "TypeScript, Next.js, T3 stack. Opinioni forti, contenuto valido.",
    category: "youtube",
    free: true,
  },
  {
    name: "Jack Herrington",
    url: "https://www.youtube.com/@jherr",
    description: "Blue Collar Coder. Tutorial pratici, patterns, architecture.",
    category: "youtube",
    free: true,
  },
  {
    name: "Lee Robinson (Vercel)",
    url: "https://www.youtube.com/@leerob",
    description:
      "Next.js, React Server Components, performance. Contenuto ufficiale.",
    category: "youtube",
    free: true,
  },
];

const categoryIcons = {
  docs: FileText,
  blogs: BookOpen,
  communities: Users,
  courses: GraduationCap,
  newsletters: Newspaper,
  youtube: Video,
};

const categoryLabels = {
  docs: "Documentazione Ufficiale",
  blogs: "Blog & Tutorial",
  communities: "Community",
  courses: "Corsi Premium",
  newsletters: "Newsletter",
  youtube: "YouTube Channels",
};

export default function TeoriaPage() {
  const grouped = resources.reduce(
    (acc, resource) => {
      if (!acc[resource.category]) acc[resource.category] = [];
      acc[resource.category].push(resource);
      return acc;
    },
    {} as Record<LearningResource["category"], LearningResource[]>,
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-green-500/10 rounded-lg">
            <BookOpen className="h-8 w-8 text-green-500" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Apprendimento</h1>
            <p className="text-muted-foreground">
              Risorse per imparare e rimanere aggiornati
            </p>
          </div>
        </div>
        <p className="text-lg leading-relaxed max-w-3xl">
          Il web evolve rapidamente. Queste sono le risorse che seguo
          quotidianamente per rimanere aggiornato. Documentazione ufficiale,
          blog di esperti, community, corsi strutturati.
        </p>
      </div>

      {/* Categories */}
      {(Object.keys(grouped) as LearningResource["category"][]).map(
        (category) => {
          const Icon = categoryIcons[category];
          return (
            <section key={category} className="space-y-4">
              <div className="flex items-center gap-2">
                <Icon className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-semibold">
                  {categoryLabels[category]}
                </h2>
                <Badge variant="secondary">{grouped[category].length}</Badge>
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
                    <Card className="h-full hover:border-primary/50 transition-colors">
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <CardTitle className="text-lg group-hover:text-primary transition-colors">
                            {resource.name}
                          </CardTitle>
                          <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge
                            variant={resource.free ? "default" : "secondary"}
                          >
                            {resource.free ? "Gratuito" : "Premium"}
                          </Badge>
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
        <h3 className="font-semibold">Strategia di Apprendimento</h3>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li>
            • <strong>Documentazione prima</strong> - Inizia sempre dalla fonte
            ufficiale.
          </li>
          <li>
            • <strong>Una newsletter</strong> - Scegliene una buona, seguila
            religiosamente.
          </li>
          <li>
            • <strong>Build to learn</strong> - Non solo tutorial, costruisci
            progetti reali.
          </li>
          <li>
            • <strong>Community</strong> - Partecipa, fai domande, aiuta gli
            altri.
          </li>
          <li>
            • <strong>Teach what you learn</strong> - Scrivi, spiega, documenta.
            Rinforza condivisione.
          </li>
        </ul>
      </div>
    </div>
  );
}
