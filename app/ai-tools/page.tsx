import { Metadata } from "next";
import {
  Cpu,
  Bot,
  Palette,
  Bug,
  FileText,
  Zap,
  ExternalLink,
  Sparkles,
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
  title: "AI Tools - Risorse",
  description:
    "Collezione di strumenti AI per coding, design, debugging e produttività",
};

interface AITool {
  name: string;
  url: string;
  description: string;
  category:
    | "coding"
    | "assistant"
    | "design"
    | "debug"
    | "docs"
    | "productivity";
  free: boolean;
  pricing?: string;
}

const aiTools: AITool[] = [
  // AI Coding Assistants
  {
    name: "GitHub Copilot",
    url: "https://github.com/features/copilot",
    description:
      "AI pair programmer di GitHub. Suggerisce codice in tempo reale, completa funzioni, genera test. Integrato in VS Code.",
    category: "coding",
    free: false,
    pricing: "$10/mese o $100/anno",
  },
  {
    name: "Cursor",
    url: "https://cursor.com",
    description:
      "Editor basato su VS Code con AI integrata. Chat inline, generazione codice, refactoring intelligente. Alternative a Copilot.",
    category: "coding",
    free: true,
    pricing: "Pro $20/mese",
  },
  {
    name: "Codeium",
    url: "https://codeium.com",
    description:
      "Autocomplete AI gratuito e illimitato. Supporta 70+ linguaggi. Alternative gratuita a Copilot.",
    category: "coding",
    free: true,
    pricing: "Gratuito illimitato",
  },
  {
    name: "Tabnine",
    url: "https://www.tabnine.com",
    description:
      "AI code completion che rispetta privacy. Addestramento su codice open source. On-premise option.",
    category: "coding",
    free: true,
    pricing: "Pro $12/mese",
  },
  // AI Chat Assistants
  {
    name: "ChatGPT",
    url: "https://chat.openai.com",
    description:
      "LLM generico per brainstorming, spiegazioni, debugging. GPT-4 per ragionamento complesso.",
    category: "assistant",
    free: true,
    pricing: "Plus $20/mese",
  },
  {
    name: "Claude",
    url: "https://claude.ai",
    description:
      "AI di Anthropic con contesto più lungo (200k tokens). Eccellente per analisi codice e documentazione.",
    category: "assistant",
    free: true,
    pricing: "Pro $20/mese",
  },
  {
    name: "Perplexity",
    url: "https://www.perplexity.ai",
    description:
      "Search engine AI con fonti. Risponde con citazioni e link verificati. Ottimo per ricerca tecnica.",
    category: "assistant",
    free: true,
    pricing: "Pro $20/mese",
  },
  // Design Tools
  {
    name: "V0.dev",
    url: "https://v0.dev",
    description:
      "Genera componenti React con shadcn/ui da descrizioni testuali. Vercel AI per UI.",
    category: "design",
    free: true,
    pricing: "Generazione limitata",
  },
  {
    name: "Galileo AI",
    url: "https://www.usegalileo.ai",
    description:
      "Genera UI designs da prompt testuali. Esporta in Figma o codice.",
    category: "design",
    free: false,
    pricing: "Da $19/mese",
  },
  {
    name: "Uizard",
    url: "https://uizard.io",
    description:
      "Crea wireframe e mockup con AI. Trasforma schizzi in design digitali.",
    category: "design",
    free: true,
    pricing: "Pro $12/mese",
  },
  {
    name: "Khroma",
    url: "https://khroma.co",
    description:
      "Genera palette colori con AI. Basato su preferenze e teoria del colore.",
    category: "design",
    free: true,
    pricing: "Gratuito",
  },
  // Debugging
  {
    name: "Sentry",
    url: "https://sentry.io",
    description:
      "Error tracking con AI. Raggruppa errori simili, suggerisce fix, prioritizzazione.",
    category: "debug",
    free: true,
    pricing: "Team $26/mese",
  },
  {
    name: "Raygun",
    url: "https://raygun.com",
    description:
      "Crash reporting e performance monitoring. AI per identificare regressioni.",
    category: "debug",
    free: false,
    pricing: "Da $8/mese",
  },
  {
    name: "CodeRabbit",
    url: "https://coderabbit.ai",
    description:
      "AI code review per PR. Spiega cambiamenti, trova bug, suggerisce miglioramenti.",
    category: "debug",
    free: true,
    pricing: "Open source gratis",
  },
  // Documentation
  {
    name: "Mintlify",
    url: "https://mintlify.com",
    description:
      "Genera documentazione da codice. AI suggerisce descrizioni, esempi, e best practices.",
    category: "docs",
    free: true,
    pricing: "Starter gratuito",
  },
  {
    name: "ReadMe",
    url: "https://readme.com",
    description:
      "Piattaforma documentazione API con AI. Genera esempi, spiega endpoints.",
    category: "docs",
    free: false,
    pricing: "Da $99/progetto",
  },
  {
    name: "Stenography",
    url: "https://stenography.dev",
    description: "Spiega automaticamente codice complesso. Genera commenti AI.",
    category: "docs",
    free: true,
    pricing: "API a pagamento",
  },
  // Productivity
  {
    name: "Notion AI",
    url: "https://www.notion.so/product/ai",
    description:
      "AI integrato in Notion. Scrive, riassume, traduce. Ottimo per note tecniche.",
    category: "productivity",
    free: false,
    pricing: "$10/mese add-on",
  },
  {
    name: "Pieces",
    url: "https://code.pieces.app",
    description:
      "Snippet manager con AI. Spiega codice, genera documentazione, cerca semanticamente.",
    category: "productivity",
    free: true,
    pricing: "Cloud $12/mese",
  },
  {
    name: "Sourcegraph Cody",
    url: "https://sourcegraph.com/cody",
    description:
      "AI che conosce la tua codebase. Risponde domande sul codice, spiega architettura.",
    category: "productivity",
    free: true,
    pricing: "Pro $9/mese",
  },
  {
    name: "Continue",
    url: "https://continue.dev",
    description:
      "Open source AI coding assistant. Usa qualsiasi LLM (GPT, Claude, locale). Gratuito.",
    category: "coding",
    free: true,
    pricing: "100% gratuito",
  },
  {
    name: "Windsurf Editor",
    url: "https://codeium.com/windsurf",
    description:
      "Editor con AI agent integrato. Può eseguire azioni, modificare multi-file, auto-complete avanzato.",
    category: "coding",
    free: false,
    pricing: "$15/mese",
  },
  {
    name: "Supermaven",
    url: "https://supermaven.com",
    description:
      "Autocomplete AI veloce. Contesto di 1 milione di token. $10/mese flat.",
    category: "coding",
    free: true,
    pricing: "Pro $10/mese",
  },
  {
    name: "Aider",
    url: "https://aider.chat",
    description:
      "AI pair programming in terminale. Multi-file editing, git integration. 100% gratuito e open source.",
    category: "coding",
    free: true,
    pricing: "Gratuito",
  },
  {
    name: "DeepSeek",
    url: "https://chat.deepseek.com",
    description:
      "LLM cinese ad alte prestazioni. Coding eccellente, reasoning avanzato. Molto economico.",
    category: "assistant",
    free: true,
    pricing: "API molto cheap",
  },
  {
    name: "Mistral AI",
    url: "https://chat.mistral.ai",
    description:
      "LLM europeo. Codestral specializzato per codice. Veloce e efficiente.",
    category: "assistant",
    free: true,
    pricing: "Le Chat gratis",
  },
  {
    name: "Bolt.new",
    url: "https://bolt.new",
    description:
      "Genera app complete da prompt. Stack moderno auto-configurato. StackBlitz AI.",
    category: "coding",
    free: true,
    pricing: "Token based",
  },
  {
    name: "Lovable.dev",
    url: "https://lovable.dev",
    description:
      "AI full-stack developer. Genera React + backend da descrizioni. Deploy automatico.",
    category: "coding",
    free: true,
    pricing: "Credits system",
  },
  {
    name: "Tempo",
    url: "https://www.tempo.new",
    description:
      "Editor visual per React. AI genera componenti, tu li editi drag-and-drop. shadcn/ui based.",
    category: "design",
    free: true,
    pricing: "Free tier generoso",
  },
  {
    name: "Recraft",
    url: "https://www.recraft.ai",
    description:
      "Genera illustrazioni vettoriali. Infinite zoom, style consistent. Per UI graphics.",
    category: "design",
    free: true,
    pricing: "Pro $20/mese",
  },
  {
    name: "Diagrams.net AI",
    url: "https://app.diagrams.net",
    description:
      "Diagrammi flowchart con AI. Descrive e genera architetture, ER diagrams.",
    category: "design",
    free: true,
    pricing: "Gratuito",
  },
  {
    name: "Relume",
    url: "https://www.relume.io",
    description:
      "AI per Webflow e Figma. Genera site maps, wireframes, copy. Export to Webflow.",
    category: "design",
    free: false,
    pricing: "Da $38/mese",
  },
  {
    name: "Snyk",
    url: "https://snyk.io",
    description:
      "Security scanning con AI. Trova vulnerabilità in dependencies, suggerisce fix.",
    category: "debug",
    free: true,
    pricing: "Team $52/dev/mese",
  },
  {
    name: "DeepCode",
    url: "https://www.deepcode.ai",
    description:
      "Snyk's AI code analysis. Semantic analysis, trova bug logici. Integra con IDE.",
    category: "debug",
    free: true,
    pricing: "Gratuito per OS",
  },
  {
    name: "GitHub Copilot Workspace",
    url: "https://github.com/features/copilot-workspace",
    description:
      "Task-level AI coding. Specifica task, AI genera plan e implementa. Copilot evoluto.",
    category: "coding",
    free: false,
    pricing: "Copilot Pro+",
  },
];

const categoryConfig = {
  coding: {
    icon: Bot,
    label: "Coding Assistants",
    color: "#8b5cf6", // violet
    bgColor: "bg-violet-500/10",
    hoverBg: "group-hover:bg-violet-500/20",
    iconColor: "text-violet-500",
  },
  assistant: {
    icon: Sparkles,
    label: "AI Chat & LLM",
    color: "#f59e0b", // amber
    bgColor: "bg-amber-500/10",
    hoverBg: "group-hover:bg-amber-500/20",
    iconColor: "text-amber-500",
  },
  design: {
    icon: Palette,
    label: "Design & UI",
    color: "#ec4899", // pink
    bgColor: "bg-pink-500/10",
    hoverBg: "group-hover:bg-pink-500/20",
    iconColor: "text-pink-500",
  },
  debug: {
    icon: Bug,
    label: "Debugging & Security",
    color: "#ef4444", // red
    bgColor: "bg-red-500/10",
    hoverBg: "group-hover:bg-red-500/20",
    iconColor: "text-red-500",
  },
  docs: {
    icon: FileText,
    label: "Documentation",
    color: "#10b981", // emerald
    bgColor: "bg-emerald-500/10",
    hoverBg: "group-hover:bg-emerald-500/20",
    iconColor: "text-emerald-500",
  },
  productivity: {
    icon: Zap,
    label: "Productivity",
    color: "#06b6d4", // cyan
    bgColor: "bg-cyan-500/10",
    hoverBg: "group-hover:bg-cyan-500/20",
    iconColor: "text-cyan-500",
  },
};

export default function AIToolsPage() {
  const grouped = aiTools.reduce(
    (acc, tool) => {
      if (!acc[tool.category]) acc[tool.category] = [];
      acc[tool.category].push(tool);
      return acc;
    },
    {} as Record<AITool["category"], AITool[]>,
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-purple-500/10 rounded-lg">
            <Cpu className="h-8 w-8 text-purple-500" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">AI Tools</h1>
            <p className="text-muted-foreground">
              Strumenti AI potenti per web development
            </p>
          </div>
        </div>
        <p className="text-lg leading-relaxed max-w-3xl">
          L&apos;intelligenza artificiale sta rivoluzionando il modo in cui
          sviluppiamo. Da coding assistants a design generators, questi tool
          aumentano la produttività senza sostituire il giudizio umano.
        </p>
      </div>

      {/* Categories */}
      {(Object.keys(grouped) as AITool["category"][]).map((category) => {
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
                {grouped[category].length} tool
              </Badge>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {grouped[category].map((tool) => (
                <a
                  key={tool.name}
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group"
                >
                  <Card className="h-full hover:border-primary/50 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-lg group-hover:text-primary transition-colors">
                          {tool.name}
                        </CardTitle>
                        <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <div className="flex items-center gap-2 mt-1 flex-wrap">
                        <Badge
                          variant={tool.free ? "default" : "secondary"}
                          style={
                            tool.free
                              ? {
                                  backgroundColor: config.color,
                                  color: "white",
                                }
                              : {}
                          }
                        >
                          {tool.free ? "Free" : "Paid"}
                        </Badge>
                        {tool.pricing && (
                          <span className="text-xs text-muted-foreground">
                            {tool.pricing}
                          </span>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-sm leading-relaxed">
                        {tool.description}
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
        <h3 className="font-semibold flex items-center gap-2">
          <Sparkles className="h-5 w-5" />
          Come usare l&apos;AI efficacemente
        </h3>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li>
            • <strong>Verifica sempre</strong> - L&apos;AI può allucinare.
            Controlla il codice generato.
          </li>
          <li>
            • <strong>Prompt chiari</strong> - Descrivi contesto, task, e
            formato output desiderato.
          </li>
          <li>
            • <strong>Itera</strong> - La prima risposta raramente è perfetta.
            Raffina con domande.
          </li>
          <li>
            • <strong>Privacy</strong> - Non condividere secrets, API keys, o
            dati sensibili.
          </li>
          <li>
            • <strong>Learning tool</strong> - Usa AI per capire, non solo
            copia. Chiedi spiegazioni.
          </li>
        </ul>
      </div>
    </div>
  );
}
