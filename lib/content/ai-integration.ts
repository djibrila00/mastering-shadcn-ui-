import { Chapter } from "@/types";

export const aiIntegrationChapter: Chapter = {
  id: "ai-integration",
  title: "Integrazione AI (Gemini)",
  description:
    "Impara a integrare Google Gemini nelle tue app React con chatbox persistente e System Prompt personalizzati",
  icon: "Bot",
  sections: [
    {
      id: "gemini-intro",
      title: "Perché Gemini?",
      content: [
        {
          type: "paragraph",
          content:
            "Google Gemini offre un ottimo rapporto qualità/prezzo per l'integrazione AI. Il modello 'flash' è veloce ed economico, ideale per chatbot contextuali. A differenza di altre API, Gemini ha un generoso piano gratuito (1.500 richieste/giorno) che rende perfetto per prototipare e per uso personale.",
        },
        {
          type: "callout",
          variant: "tip",
          title: "Confronto Modelli",
          content:
            "gemini-1.5-flash: veloce, economico, ottimo per chatbot. gemini-1.5-pro: ragionamento avanzato, ideale per analisi complesse. Per una documentazione interattiva, flash è sufficiente.",
        },
      ],
    },
    {
      id: "setup",
      title: "Setup e Configurazione",
      content: [
        {
          type: "heading",
          content: "1. Ottieni la API Key",
        },
        {
          type: "list",
          items: [
            "Vai su https://ai.google.dev",
            'Clicca "Get API key"',
            "Crea nuova API key (gratuita)",
            "Copia la chiave (inizia con AIza...)",
          ],
        },
        {
          type: "heading",
          content: "2. Installa il SDK",
        },
        {
          type: "code",
          language: "bash",
          content: `npm install @google/generative-ai`,
        },
        {
          type: "heading",
          content: "3. Configura Environment",
        },
        {
          type: "code",
          language: "bash",
          content: `# .env.local
GEMINI_API_KEY=AIzaSyA...`,
        },
        {
          type: "callout",
          variant: "warning",
          title: "Sicurezza API Key",
          content:
            "La API key NON deve mai essere esposta al browser client-side. Usa sempre una API route Next.js come proxy.",
        },
      ],
    },
    {
      id: "sdk-configuration",
      title: "Configurazione SDK",
      content: [
        {
          type: "paragraph",
          content:
            "Creiamo un file di configurazione riutilizzabile per il modello Gemini, con System Instructions personalizzate.",
        },
        {
          type: "code",
          language: "typescript",
          content: `// lib/gemini.ts
import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = process.env.GEMINI_API_KEY;

if (!API_KEY) {
  throw new Error('GEMINI_API_KEY is not set');
}

const genAI = new GoogleGenerativeAI(API_KEY);

const model = genAI.getGenerativeModel({
  model: 'gemini-1.5-flash',
  systemInstruction: \`Sei un tutor esperto che aiuta lo studente 
  a capire questa documentazione. 
  Usa un tono incoraggiante e rispondi citando le sezioni della doc.\`,
});

export default model;`,
        },
        {
          type: "paragraph",
          content:
            'Il System Instruction è il "personality prompt" dell\'AI. Definisce il tono, lo scopo e i vincoli. Più è specifico, migliori saranno le risposte.',
        },
      ],
    },
    {
      id: "api-route",
      title: "API Route Next.js",
      content: [
        {
          type: "paragraph",
          content:
            "La comunicazione con Gemini deve passare per un'API route sicura. Questo protegge la API key e permette di aggiungere rate limiting, logging, validazione.",
        },
        {
          type: "code",
          language: "typescript",
          content: `// app/api/chat/route.ts
import { NextRequest, NextResponse } from 'next/server';
import model from '@/lib/gemini';

export async function POST(req: NextRequest) {
  try {
    const { message, history, context } = await req.json();
    
    const chat = model.startChat({
      history: history.map((msg: any) => ({
        role: msg.role,
        parts: [{ text: msg.content }],
      })),
    });

    const result = await chat.sendMessage(message);
    const response = result.response.text();

    return NextResponse.json({ response });
  } catch (error) {
    console.error('Chat error:', error);
    return NextResponse.json(
      { error: 'Failed to generate response' },
      { status: 500 }
    );
  }
}`,
        },
        {
          type: "callout",
          variant: "info",
          title: "Context-Aware Responses",
          content:
            'Aggiungi il capitolo corrente come context per risposte più rilevanti. Esempio: studente legge "Debugging" → AI risponde con esempi di errori comuni.',
        },
      ],
    },
    {
      id: "chatbox-component",
      title: "Componente Chatbox",
      content: [
        {
          type: "paragraph",
          content:
            "La chatbox è l'interfaccia utente dell'AI. Deve essere sempre accessibile ma non invasiva. Pattern consigliato: floating button che si espande in chat drawer.",
        },
        {
          type: "code",
          language: "typescript",
          content: `// components/Chatbox.tsx
'use client';

import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface Message {
  role: 'user' | 'model';
  content: string;
  timestamp: number;
}

export function Chatbox({ currentChapter }: { currentChapter?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = {
      role: 'user',
      content: input,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: input,
          history: messages,
          context: currentChapter,
        }),
      });

      const data = await response.json();

      const modelMessage: Message = {
        role: 'model',
        content: data.response,
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, modelMessage]);
    } catch (error) {
      console.error('Failed to send message:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="h-14 w-14 rounded-full shadow-lg"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      )}

      {/* Chat Drawer */}
      {isOpen && (
        <div className="w-96 h-[500px] bg-background border rounded-lg shadow-xl flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b">
            <div className="flex items-center gap-2">
              <Bot className="h-5 w-5 text-primary" />
              <span className="font-semibold">AI Tutor</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={\`flex gap-2 \${
                  msg.role === 'user' ? 'flex-row-reverse' : ''
                }\`}
              >
                <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                  {msg.role === 'user' ? (
                    <User className="h-4 w-4" />
                  ) : (
                    <Bot className="h-4 w-4" />
                  )}
                </div>
                <div
                  className={\`max-w-[80%] rounded-lg p-3 \${
                    msg.role === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted'
                  }\`}
                >
                  <p className="text-sm">{msg.content}</p>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <div className="animate-pulse">●●●</div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t">
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Chiedi qualcosa..."
                disabled={loading}
              />
              <Button onClick={sendMessage} disabled={loading}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}`,
        },
      ],
    },
    {
      id: "best-practices",
      title: "Best Practices",
      content: [
        {
          type: "heading",
          content: "1. Rate Limiting",
        },
        {
          type: "paragraph",
          content:
            "Proteggi la tua API route da abuso. Implementa rate limiting basato su IP o user ID per evitare costi imprevisti.",
        },
        {
          type: "heading",
          content: "2. Conversation History",
        },
        {
          type: "paragraph",
          content:
            "Mantieni la storia della conversazione per coerenza, ma limita la lunghezza (ultimi 10-20 messaggi) per risparmiare token.",
        },
        {
          type: "heading",
          content: "3. Error Handling",
        },
        {
          type: "paragraph",
          content:
            'Gestisci sempre errori di rete e API. Mostra messaggi user-friendly: "Il tutor AI è momentaneamente indisponibile" invece di errori tecnici.',
        },
        {
          type: "heading",
          content: "4. Persistent Storage",
        },
        {
          type: "code",
          language: "typescript",
          content: `// Salva chat in localStorage
useEffect(() => {
  localStorage.setItem('chat-history', JSON.stringify(messages));
}, [messages]);

useEffect(() => {
  const saved = localStorage.getItem('chat-history');
  if (saved) setMessages(JSON.parse(saved));
}, []);`,
        },
      ],
    },
    {
      id: "chatbot-ux-theory",
      title: "Design di Chatbot: Principi di UX Conversazionale",
      content: [
        {
          type: "paragraph",
          content:
            "Un chatbot non è solo un'API che risponde. È un'interfaccia conversazionale che richiede attenzione a persona, tono, feedback e gestione errori. La differenza tra un chatbot utile e uno frustrante sta nel design, non nella tecnologia.",
        },
        {
          type: "heading",
          content: "1. Personalità e Tono",
        },
        {
          type: "paragraph",
          content:
            "L'AI deve avere una personalità coerente. Nel nostro caso: tutor esperto, paziente, incoraggiante. Mai arrogante, mai condiscendente. Lo studente deve sentirsi a suo agio a fare domande 'stupide'.",
        },
        {
          type: "callout",
          variant: "tip",
          title: "System Prompt Ottimale",
          content:
            "Definisci ruolo, tono, formato risposta, e vincoli nel system prompt. Più sei preciso, più l'AI si comporta come desideri. Testa iterativamente: ogni modifica al prompt cambia il comportamento.",
        },
        {
          type: "heading",
          content: "2. Gestione dell'Incertezza",
        },
        {
          type: "paragraph",
          content:
            "L'AI deve ammettere quando non sa qualcosa. 'Non sono sicuro, ma ecco cosa so...' è infinitamente meglio di una risposta inventata. L'hallucination (allucinazione) è il rischio più grande dei LLM.",
        },
        {
          type: "list",
          items: [
            "Se la domanda è fuori contesto, suggerisci argomenti correlati",
            "Per risposte complesse, scomponi in passaggi numerati",
            "Usa esempi concreti, mai solo definizioni astratte",
            "Conferma la comprensione: 'Vuoi che approfondisca X o Y?'",
          ],
        },
        {
          type: "heading",
          content: "3. Context Awareness",
        },
        {
          type: "paragraph",
          content:
            "L'utente non dovrebbe ripetere il contesto. Se sta leggendo il capitolo 'Database', l'AI deve sapere che la conversazione ruota attorno ai database. Passa il contesto come parte del prompt.",
        },
        {
          type: "heading",
          content: "4. Feedback e Stati di Caricamento",
        },
        {
          type: "paragraph",
          content:
            "L'AI impiega tempo a rispondere. Mostra sempre uno stato di caricamento: spinner, dots animati, o 'Sto pensando...'. L'assenza di feedback crea ansia: l'utente pensa che l'app si sia bloccata.",
        },
      ],
    },
    {
      id: "ai-architecture-patterns",
      title: "Pattern Architetturali per AI nelle App",
      content: [
        {
          type: "paragraph",
          content:
            "Integrare AI richiede decisioni architetturali. Dove chiami l'API? Come gestisci i costi? Come scalare? Ecco i pattern che funzionano in produzione.",
        },
        {
          type: "callout",
          variant: "info",
          title: "Pattern: API Route Proxy",
          content:
            "Mai chiamare Gemini direttamente dal client. Espone la API key. Crea un endpoint /api/chat che chiama Gemini server-side. Aggiungi rate limiting, logging, caching.",
        },
        {
          type: "callout",
          variant: "warning",
          title: "Cost Management",
          content:
            "I token costano. Un utente che fa 100 domande lunghe può costare $1-2/giorno. Implementa: rate limiting per utente, cache per domande frequenti, avvisi per spike anomali.",
        },
        {
          type: "heading",
          content: "Streaming vs Complete",
        },
        {
          type: "paragraph",
          content:
            "Le risposte lunghe bloccano l'UI se aspetti il completamento. Lo streaming (token-by-token) dà feedback immediato, migliora la percezione di velocità. Implementa con Server-Sent Events o Web Streams API.",
        },
        {
          type: "heading",
          content: "Errori Comuni da Evitare",
        },
        {
          type: "list",
          items: [
            "Non validare mai input: prompt injection è un rischio reale",
            "Non gestire rate limits dell'API: 429 errors non gestiti crashano l'app",
            "Logging in chiaro: le conversazioni possono contenere dati sensibili",
            "Nessun fallback: se l'AI fallisce, l'utente deve avere un'alternativa",
          ],
        },
      ],
    },
    {
      id: "prompt-engineering",
      title: "Prompt Engineering: Arte e Scienza",
      content: [
        {
          type: "paragraph",
          content:
            "Prompt engineering è la capacità di comunicare efficacemente con un LLM. Non è magia, è metodologia. Un buon prompt può trasformare una risposta mediocre in una eccellente. Un cattivo prompt può far allucinare anche il modello più avanzato.",
        },
        {
          type: "heading",
          content: "Anatomia di un Ottimo Prompt",
        },
        {
          type: "list",
          items: [
            "Role/Context: definisci chi è l'AI ('Sei un tutor esperto di React...')",
            "Task: descrivi esattamente cosa vuoi ('Spiegami useEffect con un esempio pratico')",
            "Format: specifica come vuoi la risposta ('3 paragrafi, poi un code block')",
            "Constraints: limiti e regole ('Non usare termini troppo tecnici, livello junior')",
            "Examples: few-shot learning ('Ecco 2 esempi di output ideale...')",
          ],
        },
        {
          type: "callout",
          variant: "tip",
          title: "Chain-of-Thought",
          content:
            "Per task complessi, chiedi all'AI di 'pensare passo dopo passo'. Aggiungi 'Spiega il tuo ragionamento prima di dare la risposta finale'. Migliora drasticamente la qualità su problemi logici.",
        },
        {
          type: "heading",
          content: "Tecniche Avanzate",
        },
        {
          type: "paragraph",
          content:
            "Zero-shot: una sola richiesta chiara. Few-shot: esempi nel prompt per guidare lo stile. System prompts: istruzioni di base che definiscono il comportamento. Temperature: 0 per risposte deterministiche, 1 per creative.",
        },
        {
          type: "heading",
          content: "Iterazione e Refinement",
        },
        {
          type: "paragraph",
          content:
            "Il primo prompt raramente è perfetto. Itera: analizza la risposta, identifica cosa manca, modifica il prompt. Tieni un 'prompt library' con varianti testate. Documenta quali prompt funzionano meglio per ogni task.",
        },
      ],
    },
    {
      id: "ai-ethics",
      title: "AI Ethics: Responsabilità dello Sviluppatore",
      content: [
        {
          type: "paragraph",
          content:
            "Integrare AI nelle app porta responsabilità etiche. Non è 'solo tecnologia'. Le decisioni che prendi influenzano utenti reali. La velocità di sviluppo non giustifica danni sociali.",
        },
        {
          type: "heading",
          content: "Bias e Fairness",
        },
        {
          type: "paragraph",
          content:
            "I modelli AI riflettono i bias dei dati di training. Se chiedi 'genera foto di un CEO', restituirà uomini bianchi 90% delle volte. Testa sistematicamente per bias di genere, razza, età. Implementa guardrails che rilevano output problematici.",
        },
        {
          type: "callout",
          variant: "warning",
          title: "Hallucination Awareness",
          content:
            "L'AI può inventare fatti con sicurezza. Non presentare output AI come verità assoluta. Aggiungi disclaimer ('Generato da AI, verifica le informazioni'). Per fatti critici, richiedi fonti o link a documentazione ufficiale.",
        },
        {
          type: "heading",
          content: "Privacy e Consenso",
        },
        {
          type: "paragraph",
          content:
            "Gli utenti devono sapere quando interagiscono con AI. Non nascondere la natura automatizzata del servizio. Informativa privacy deve specificare: dati inviati a LLM, retention policy, possibilità di opt-out.",
        },
        {
          type: "heading",
          content: "Impact Assessment",
        },
        {
          type: "list",
          items: [
            "Chiediti: questa feature AI sostituisce lavoro umano in modo problematico?",
            "Valuta: l'utente ha controllo sulla decisione AI o è obbligato ad accettarla?",
            "Considera: ci sono vulnerabilità di sicurezza specifiche dell'AI (prompt injection)?",
            "Pianifica: come gestiamo casi edge dove l'AI fallisce gravemente?",
          ],
        },
        {
          type: "callout",
          variant: "success",
          title: "Human-in-the-Loop",
          content:
            "Per decisioni importanti, l'AI suggerisce ma l'umano decide. Autocomplete vs auto-send. Content suggestion vs auto-publish. Mantieni l'umano come ultimo gatekeeper.",
        },
      ],
    },
    {
      id: "future-of-ai-dev",
      title: "Il Futuro dello Sviluppo con AI",
      content: [
        {
          type: "paragraph",
          content:
            "Stiamo vivendo una transizione epocale. L'AI non sostituirà gli sviluppatori, ma trasformerà radicalmente il lavoro. Chi impara a collaborare con AI sarà 10x più produttivo. Chi resiste sarà obsoleto.",
        },
        {
          type: "heading",
          content: "AI-Native Development",
        },
        {
          type: "paragraph",
          content:
            "Il workflow del futuro: specifica in linguaggio naturale → AI genera bozza → sviluppatore review, corregge, integra → AI testa e documenta. Il codice diventa output secondario, la specifica diventa primary artifact.",
        },
        {
          type: "heading",
          content: "Competenze che Rimarranno Preziose",
        },
        {
          type: "list",
          items: [
            "System design: architettura, scalabilità, trade-off. AI genera codice, non progetta sistemi.",
            "Code review: valutare qualità, security, maintainability di codice AI-generato.",
            "Domain expertise: capire il problema business, requisiti utente, contesto specifico.",
            "Debugging: quando l'AI sbaglia, serve mente umana per capire perché e correggere.",
            "Ethics e UX: decidere COSA costruire e COME presentarlo agli utenti.",
          ],
        },
        {
          type: "callout",
          variant: "tip",
          title: "Adattarsi Ora",
          content:
            "Inizia oggi: usa Copilot quotidianamente, impara prompt engineering, automatizza task ripetitivi con AI. Chi ha 2 anni di esperienza AI-native avrà un vantaggio insormontabile.",
        },
      ],
    },
  ],
};
