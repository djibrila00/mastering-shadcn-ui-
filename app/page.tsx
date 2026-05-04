import Link from "next/link";
import { getNavItems } from "@/lib/content";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  BookOpen,
  Sparkles,
  Code2,
  Database,
  CreditCard,
  Users,
  Bell,
  Bug,
  Navigation,
  Cpu,
  Cloud,
  Palette,
  ExternalLink,
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Sparkles,
  Bot: Sparkles,
  Palette: Code2,
  Navigation,
  Bug,
  Database,
  CreditCard,
  Users,
  Bell,
  BookOpen,
};

export default function HomePage() {
  const navItems = getNavItems();

  return (
    <div className="space-y-12">
      {/* Hero */}
      <div className="space-y-4 text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
          <Sparkles className="h-4 w-4" />
          <span>Documentazione Educativa</span>
        </div>

        <h1 className="text-5xl font-bold tracking-tight">
          Mastering Shadcn Studio
        </h1>

        <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Impara a costruire applicazioni web moderne con Next.js, shadcn/ui, e
          le best practices dello sviluppo frontend.
        </p>

        <div className="flex items-center justify-center gap-4 pt-4">
          <Button asChild size="lg">
            <Link href="/genesis">
              Inizia il percorso
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link href="/ai-integration">Esplora capitoli</Link>
          </Button>
        </div>
      </div>

      {/* Features */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <BookOpen className="h-8 w-8 text-primary mb-2" />
            <CardTitle>9 Capitoli Dettagliati</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Dalle basi di Next.js alle integrazioni avanzate con Stripe e AI.
            </CardDescription>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <Sparkles className="h-8 w-8 text-primary mb-2" />
            <CardTitle>AI Tutor Integrato</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Chiedi alla chatbox AI per chiarimenti mentre studi. Ricevi
              risposte contestuali sulla documentazione.
            </CardDescription>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <Code2 className="h-8 w-8 text-primary mb-2" />
            <CardTitle>Codice Pronto</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Snippet di codice copiabili, esempi reali dal progetto
              ComponentsSite.
            </CardDescription>
          </CardContent>
        </Card>
      </div>

      {/* Chapters Grid */}
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold tracking-tight">
          Contenuti della Documentazione
        </h2>

        <div className="grid md:grid-cols-2 gap-4">
          {navItems.map((item, index) => {
            const Icon = iconMap[item.icon] || BookOpen;

            return (
              <Link key={item.id} href={item.href}>
                <Card className="group hover:border-primary/50 transition-colors cursor-pointer h-full">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                          <Icon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">
                            {item.title}
                          </CardTitle>
                          <p className="text-sm text-muted-foreground">
                            Capitolo {index + 1}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                    </div>
                  </CardHeader>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Resources Grid */}
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold tracking-tight">
          Risorse Esterne
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link href="/ai-tools">
            <Card className="group hover:border-primary/50 transition-colors cursor-pointer h-full">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-purple-500/10 flex items-center justify-center group-hover:bg-purple-500/20 transition-colors">
                      <Cpu className="h-5 w-5 text-purple-500" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">AI Tools</CardTitle>
                      <p className="text-sm text-muted-foreground">
                        35+ strumenti AI
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Coding assistants, design tools, productivity. Tutto l'AI che
                  serve per sviluppare.
                </CardDescription>
              </CardContent>
            </Card>
          </Link>

          <Link href="/servizi">
            <Card className="group hover:border-primary/50 transition-colors cursor-pointer h-full">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                      <Cloud className="h-5 w-5 text-blue-500" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Servizi Cloud</CardTitle>
                      <p className="text-sm text-muted-foreground">
                        Database, hosting, auth
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Stripe, Supabase, Vercel, e tutti i servizi per costruire un
                  SaaS moderno.
                </CardDescription>
              </CardContent>
            </Card>
          </Link>

          <Link href="/inspirazione">
            <Card className="group hover:border-primary/50 transition-colors cursor-pointer h-full">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-pink-500/10 flex items-center justify-center group-hover:bg-pink-500/20 transition-colors">
                      <Sparkles className="h-5 w-5 text-pink-500" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Inspirazione</CardTitle>
                      <p className="text-sm text-muted-foreground">
                        20+ siti di design
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Mobbin, Awwwards, Land Book. Trova inspirazione per i tuoi
                  progetti.
                </CardDescription>
              </CardContent>
            </Card>
          </Link>

          <Link href="/teoria">
            <Card className="group hover:border-primary/50 transition-colors cursor-pointer h-full">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-green-500/10 flex items-center justify-center group-hover:bg-green-500/20 transition-colors">
                      <BookOpen className="h-5 w-5 text-green-500" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Apprendimento</CardTitle>
                      <p className="text-sm text-muted-foreground">
                        Docs, blogs, corsi
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Documentazione ufficiale, blogs di esperti, corsi e community
                  per imparare.
                </CardDescription>
              </CardContent>
            </Card>
          </Link>

          <Link href="/ui-ux">
            <Card className="group hover:border-primary/50 transition-colors cursor-pointer h-full">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-amber-500/10 flex items-center justify-center group-hover:bg-amber-500/20 transition-colors">
                      <Palette className="h-5 w-5 text-amber-500" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">UI/UX Libraries</CardTitle>
                      <p className="text-sm text-muted-foreground">
                        Componenti e design
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  shadcn/ui, Aceternity, Magic UI. Le migliori librerie di
                  componenti React.
                </CardDescription>
              </CardContent>
            </Card>
          </Link>

          <a
            href="https://ui.shadcn.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Card className="group hover:border-primary/50 transition-colors cursor-pointer h-full">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <ExternalLink className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">shadcn/ui</CardTitle>
                      <p className="text-sm text-muted-foreground">
                        Documentazione ufficiale
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-all" />
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Vai al sito ufficiale per componenti aggiuntivi, temi e
                  documentazione completa.
                </CardDescription>
              </CardContent>
            </Card>
          </a>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-muted rounded-xl p-8 text-center space-y-4">
        <h3 className="text-2xl font-semibold">Pronto a iniziare?</h3>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Inizia con il capitolo "Genesi del Progetto" per capire
          l\'architettura e le scelte tecniche dietro ComponentsSite.
        </p>
        <Button asChild size="lg">
          <Link href="/genesis">
            Capitolo 1: Genesis
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
