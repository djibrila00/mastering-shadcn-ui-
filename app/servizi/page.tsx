import { Metadata } from "next";
import {
  Cloud,
  CreditCard,
  Database,
  Server,
  Shield,
  HardDrive,
  ExternalLink,
  Globe,
  Activity,
  Mail,
  Search,
  FlaskConical,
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
  title: "Servizi Cloud - Risorse",
  description:
    "Servizi cloud essenziali per sviluppare e deployare applicazioni moderne",
};

interface CloudService {
  name: string;
  url: string;
  description: string;
  category:
    | "payment"
    | "database"
    | "hosting"
    | "auth"
    | "realtime"
    | "storage"
    | "cdn"
    | "monitoring"
    | "email"
    | "search"
    | "testing";
  freeTier: boolean;
}

const services: CloudService[] = [
  // Payment
  {
    name: "Stripe",
    url: "https://stripe.com",
    description:
      "Piattaforma di pagamento completa. Checkout hosted, subscription management, invoicing, tax automation.",
    category: "payment",
    freeTier: true,
  },
  {
    name: "Paddle",
    url: "https://paddle.com",
    description:
      "Merchant of Record per SaaS. Gestisce tax, compliance, e pagamenti globali. Più costoso ma zero headache.",
    category: "payment",
    freeTier: false,
  },
  {
    name: "Lemon Squeezy",
    url: "https://www.lemonsqueezy.com",
    description:
      "Payment e tax per SaaS indie. UI moderna, facile da integrare. Merchant of Record.",
    category: "payment",
    freeTier: true,
  },
  // Database
  {
    name: "Supabase",
    url: "https://supabase.com",
    description:
      "Firebase open source alternative. PostgreSQL, auth, realtime, storage. Generous free tier.",
    category: "database",
    freeTier: true,
  },
  {
    name: "PlanetScale",
    url: "https://planetscale.com",
    description:
      "MySQL serverless con branching. Deploy preview databases, zero-downtime migrations.",
    category: "database",
    freeTier: true,
  },
  {
    name: "Neon",
    url: "https://neon.tech",
    description:
      "PostgreSQL serverless. Autoscaling, branching, generous free tier.",
    category: "database",
    freeTier: true,
  },
  {
    name: "MongoDB Atlas",
    url: "https://www.mongodb.com/atlas",
    description: "Database NoSQL managed. Free tier 512MB, scaling automatico.",
    category: "database",
    freeTier: true,
  },
  // Hosting
  {
    name: "Vercel",
    url: "https://vercel.com",
    description:
      "Hosting ottimizzato per Next.js. Edge functions, analytics, preview deployments. Free tier generoso.",
    category: "hosting",
    freeTier: true,
  },
  {
    name: "Netlify",
    url: "https://www.netlify.com",
    description:
      "JAMstack hosting con CI/CD integrato. Form handling, identity, functions.",
    category: "hosting",
    freeTier: true,
  },
  {
    name: "Railway",
    url: "https://railway.app",
    description:
      "Deploy facile per fullstack apps. Docker support, database integrati, scaling automatico.",
    category: "hosting",
    freeTier: true,
  },
  {
    name: "Fly.io",
    url: "https://fly.io",
    description:
      "Deploy app globali su edge. Docker containers, database regions, performance.",
    category: "hosting",
    freeTier: true,
  },
  // Auth
  {
    name: "Clerk",
    url: "https://clerk.com",
    description:
      "Auth completo per Next.js. UI components, session management, organizations. Molto developer-friendly.",
    category: "auth",
    freeTier: true,
  },
  {
    name: "Auth0",
    url: "https://auth0.com",
    description:
      "Identity platform enterprise. Social login, MFA, enterprise SSO. Più complesso ma potente.",
    category: "auth",
    freeTier: true,
  },
  {
    name: "Lucia",
    url: "https://lucia-auth.com",
    description:
      "Auth library per TypeScript. Non è un servizio ma un framework. Host your own auth.",
    category: "auth",
    freeTier: true,
  },
  // Realtime
  {
    name: "Pusher",
    url: "https://pusher.com",
    description:
      "WebSocket as a service. Realtime notifications, chat, live updates. Facile da integrare.",
    category: "realtime",
    freeTier: true,
  },
  {
    name: "Ably",
    url: "https://ably.com",
    description:
      "Pub/sub realtime. Message history, presence, higher reliability di Pusher.",
    category: "realtime",
    freeTier: true,
  },
  {
    name: "Socket.io",
    url: "https://socket.io",
    description:
      "WebSocket library. Self-hosted o con managed services. Standard de facto.",
    category: "realtime",
    freeTier: true,
  },
  // Storage
  {
    name: "Cloudflare R2",
    url: "https://www.cloudflare.com/developer-platform/r2/",
    description:
      "Object storage S3-compatible. Zero egress fees, prezzi bassi. Ottimo per media.",
    category: "storage",
    freeTier: true,
  },
  {
    name: "AWS S3",
    url: "https://aws.amazon.com/s3/",
    description:
      "Standard industry per object storage. Infinitamente scalabile, complesso.",
    category: "storage",
    freeTier: true,
  },
  {
    name: "Uploadthing",
    url: "https://uploadthing.com",
    description:
      "File upload per Next.js. Type-safe, facile da usare, free tier generoso.",
    category: "storage",
    freeTier: true,
  },
  // CDN & Edge
  {
    name: "Cloudflare",
    url: "https://www.cloudflare.com",
    description:
      "CDN, DNS, DDoS protection, Workers edge compute. Piano free incredibilmente generoso.",
    category: "cdn",
    freeTier: true,
  },
  {
    name: "Fastly",
    url: "https://www.fastly.com",
    description:
      "Edge cloud platform. CDN avanzato, compute @ edge. Usato da GitHub, Stripe.",
    category: "cdn",
    freeTier: false,
  },
  // Monitoring
  {
    name: "Datadog",
    url: "https://www.datadoghq.com",
    description:
      "Monitoring completo: APM, logs, infrastructure, RUM. Enterprise standard.",
    category: "monitoring",
    freeTier: true,
  },
  {
    name: "New Relic",
    url: "https://newrelic.com",
    description:
      "Observability platform. Application monitoring, logs, traces. 100GB free/mese.",
    category: "monitoring",
    freeTier: true,
  },
  {
    name: "Plausible",
    url: "https://plausible.io",
    description:
      "Analytics privacy-friendly. No cookies, GDPR compliant. Open source option.",
    category: "monitoring",
    freeTier: false,
  },
  // Email
  {
    name: "Resend",
    url: "https://resend.com",
    description:
      "Email per developers. API moderna, deliverability eccellente. Da 3000 email/mese free.",
    category: "email",
    freeTier: true,
  },
  {
    name: "SendGrid",
    url: "https://sendgrid.com",
    description:
      "Twilio email platform. Transactional e marketing email. 100 email/day free.",
    category: "email",
    freeTier: true,
  },
  {
    name: "Postmark",
    url: "https://postmarkapp.com",
    description:
      "Transactional email veloce. Ottima deliverability, tracking dettagliato.",
    category: "email",
    freeTier: false,
  },
  // Search
  {
    name: "Algolia",
    url: "https://www.algolia.com",
    description:
      "Search as a service. Instant search, typo tolerant, faceting. 10k search/mese free.",
    category: "search",
    freeTier: true,
  },
  {
    name: "Meilisearch",
    url: "https://www.meilisearch.com",
    description:
      "Open source search engine. Alternativa ad Algolia, self-host o cloud.",
    category: "search",
    freeTier: true,
  },
  {
    name: "Typesense",
    url: "https://typesense.org",
    description:
      "Open source typo-tolerant search engine. Instant search, faceting, geosearch.",
    category: "search",
    freeTier: true,
  },
  // Testing
  {
    name: "BrowserStack",
    url: "https://www.browserstack.com",
    description:
      "Cross-browser testing. 3000+ device/browser combos. Automazione inclusa.",
    category: "testing",
    freeTier: true,
  },
  {
    name: "Playwright",
    url: "https://playwright.dev",
    description:
      "E2E testing framework Microsoft. Multi-browser, codegen, trace viewer. Open source.",
    category: "testing",
    freeTier: true,
  },
];

const categoryConfig = {
  payment: {
    icon: CreditCard,
    label: "Payment & Billing",
    color: "#10b981", // emerald
    bgColor: "bg-emerald-500/10",
    hoverBg: "group-hover:bg-emerald-500/20",
    iconColor: "text-emerald-500",
  },
  database: {
    icon: Database,
    label: "Database",
    color: "#3b82f6", // blue
    bgColor: "bg-blue-500/10",
    hoverBg: "group-hover:bg-blue-500/20",
    iconColor: "text-blue-500",
  },
  hosting: {
    icon: Server,
    label: "Hosting & Deploy",
    color: "#8b5cf6", // violet
    bgColor: "bg-violet-500/10",
    hoverBg: "group-hover:bg-violet-500/20",
    iconColor: "text-violet-500",
  },
  auth: {
    icon: Shield,
    label: "Authentication",
    color: "#f59e0b", // amber
    bgColor: "bg-amber-500/10",
    hoverBg: "group-hover:bg-amber-500/20",
    iconColor: "text-amber-500",
  },
  realtime: {
    icon: Cloud,
    label: "Realtime",
    color: "#06b6d4", // cyan
    bgColor: "bg-cyan-500/10",
    hoverBg: "group-hover:bg-cyan-500/20",
    iconColor: "text-cyan-500",
  },
  storage: {
    icon: HardDrive,
    label: "Storage & CDN",
    color: "#ec4899", // pink
    bgColor: "bg-pink-500/10",
    hoverBg: "group-hover:bg-pink-500/20",
    iconColor: "text-pink-500",
  },
  cdn: {
    icon: Globe,
    label: "CDN & Edge",
    color: "#f97316", // orange
    bgColor: "bg-orange-500/10",
    hoverBg: "group-hover:bg-orange-500/20",
    iconColor: "text-orange-500",
  },
  monitoring: {
    icon: Activity,
    label: "Monitoring",
    color: "#ef4444", // red
    bgColor: "bg-red-500/10",
    hoverBg: "group-hover:bg-red-500/20",
    iconColor: "text-red-500",
  },
  email: {
    icon: Mail,
    label: "Email Services",
    color: "#6366f1", // indigo
    bgColor: "bg-indigo-500/10",
    hoverBg: "group-hover:bg-indigo-500/20",
    iconColor: "text-indigo-500",
  },
  search: {
    icon: Search,
    label: "Search",
    color: "#14b8a6", // teal
    bgColor: "bg-teal-500/10",
    hoverBg: "group-hover:bg-teal-500/20",
    iconColor: "text-teal-500",
  },
  testing: {
    icon: FlaskConical,
    label: "Testing",
    color: "#84cc16", // lime
    bgColor: "bg-lime-500/10",
    hoverBg: "group-hover:bg-lime-500/20",
    iconColor: "text-lime-500",
  },
};

export default function ServiziPage() {
  const grouped = services.reduce(
    (acc, service) => {
      if (!acc[service.category]) acc[service.category] = [];
      acc[service.category].push(service);
      return acc;
    },
    {} as Record<CloudService["category"], CloudService[]>,
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-500/10 rounded-lg">
            <Cloud className="h-8 w-8 text-blue-500" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Servizi Cloud</h1>
            <p className="text-muted-foreground">
              Infrastruttura per applicazioni moderne
            </p>
          </div>
        </div>
        <p className="text-lg leading-relaxed max-w-3xl">
          Oggi non serve configurare server fisici. Questi servizi managed ti
          permettono di focus su codice, non infrastruttura. La maggior parte ha
          generosi free tier per iniziare.
        </p>
      </div>

      {/* Categories */}
      {(Object.keys(grouped) as CloudService["category"][]).map((category) => {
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
                {grouped[category].length} servizi
              </Badge>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {grouped[category].map((service) => (
                <a
                  key={service.name}
                  href={service.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group"
                >
                  <Card className="h-full hover:border-primary/50 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-lg group-hover:text-primary transition-colors">
                          {service.name}
                        </CardTitle>
                        <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge
                          variant={service.freeTier ? "default" : "secondary"}
                          style={
                            service.freeTier
                              ? {
                                  backgroundColor: config.color,
                                  color: "white",
                                }
                              : {}
                          }
                        >
                          {service.freeTier ? "Free Tier" : "Paid Only"}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-sm leading-relaxed">
                        {service.description}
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
        <h3 className="font-semibold">Strategia di Scelta</h3>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li>
            • <strong>Start free</strong> - Inizia con free tier, scala quando
            serve.
          </li>
          <li>
            • <strong>Vendor lock-in</strong> - Preferisci servizi con API
            standard (S3, SMTP).
          </li>
          <li>
            • <strong>Edge locations</strong> - Scegli servizi con CDN vicino ai
            tuoi utenti.
          </li>
          <li>
            • <strong>Monitoring</strong> - Usa sempre analytics per capire
            costi reali.
          </li>
        </ul>
      </div>
    </div>
  );
}
