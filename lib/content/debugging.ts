import { Chapter } from "@/types";

export const debuggingChapter: Chapter = {
  id: "debugging",
  title: "Debugging & Problem Solving",
  description:
    "Come leggere errori nel terminale Next.js, usare console.log strategicamente e risolvere errori comuni",
  icon: "Bug",
  sections: [
    {
      id: "reading-errors",
      title: "Leggere Errori nel Terminale",
      content: [
        {
          type: "paragraph",
          content:
            "Gli errori in Next.js possono sembrare intimidatori, ma seguono un pattern prevedibile. Imparare a leggerli ti farà risparmiare ore di debug.",
        },
        {
          type: "heading",
          content: "Anatomia di un Errore",
        },
        {
          type: "code",
          language: "text",
          content: `Error: Cannot read properties of undefined (reading 'map')
    at UserList (./app/components/UserList.tsx:15:21)
    at processTicksAndRejections (node:internal/process/task_queues:95:5)
    at async ProfilePage (./app/profile/page.tsx:12:5)`,
        },
        {
          type: "list",
          items: [
            "Prima riga: Il messaggio d'errore specifico (Cannot read properties of undefined)",
            "Seconda riga: Dove è successo (UserList.tsx, linea 15, colonna 21)",
            "Stack trace: La catena di chiamate che ha portato all'errore",
            'Caused by: Se c\'è un errore "wrapped", mostra la causa root',
          ],
        },
        {
          type: "callout",
          variant: "tip",
          title: "Pattern: L'errore è sempre più in alto",
          content:
            "Il vero problema è spesso nelle prime 2-3 righe dello stack trace. Le righe inferiori sono solo la conseguenza.",
        },
        {
          type: "heading",
          content: "Errori Comuni Next.js",
        },
        {
          type: "code",
          language: "text",
          content: `❌ "use client" directive must be at the top of the file
→ Metti 'use client' prima di qualsiasi import

❌ Cannot find module '@/components/ui/button'
→ Controlla il path, verifica tsconfig.json paths

❌ window is not defined
→ Stai usando 'window' in un Server Component. 
  Aggiungi 'use client' o usa typeof window !== 'undefined'

❌ Hydration failed because the initial UI...
→ Server e client renderizzano HTML diverso.
  Verifica dati dinamici (Date, Math.random())`,
        },
      ],
    },
    {
      id: "console-log",
      title: "console.log Strategico",
      content: [
        {
          type: "paragraph",
          content:
            "Il buon vecchio console.log rimane uno strumento potentissimo. La differenza tra un debug lento e uno veloce è la strategia con cui lo usi.",
        },
        {
          type: "heading",
          content: "1. console.log con Label",
        },
        {
          type: "code",
          language: "typescript",
          content: `// ❌ Non utile - quale log è questo?
console.log(data);

// ✅ Chiaro e tracciabile
console.log('fetchUsers response:', data);
console.log('UserList render, users count:', users.length);
console.log('handleSubmit, formData:', formData);`,
        },
        {
          type: "heading",
          content: "2. console.table per Array/Object",
        },
        {
          type: "code",
          language: "typescript",
          content: `const users = [
  { id: 1, name: 'Alice', role: 'admin' },
  { id: 2, name: 'Bob', role: 'user' },
];

// Bella tabella formattata
console.table(users);

// Mostra solo colonne specifiche
console.table(users, ['name', 'role']);`,
        },
        {
          type: "heading",
          content: "3. console.group per Flussi Complessi",
        },
        {
          type: "code",
          language: "typescript",
          content: `console.group('Payment Flow');
console.log('Step 1: Validating cart', cart);
console.log('Step 2: Creating Stripe session');
console.log('Step 3: Redirecting to checkout');
console.groupEnd();

// Output:
// Payment Flow
//   Step 1: Validating cart {...}
//   Step 2: Creating Stripe session
//   Step 3: Redirecting to checkout`,
        },
        {
          type: "heading",
          content: "4. console.time per Performance",
        },
        {
          type: "code",
          language: "typescript",
          content: `console.time('fetchData');
const data = await fetchData();
console.timeEnd('fetchData');
// → fetchData: 245.123ms`,
        },
      ],
    },
    {
      id: "hydration-errors",
      title: "Errori di Hydration",
      content: [
        {
          type: "paragraph",
          content:
            "Gli hydration error sono tra i più frustranti in Next.js 13+. Succedono quando il server renderizza HTML diverso dal client.",
        },
        {
          type: "callout",
          variant: "warning",
          title: "Causa #1: Dati Dinamici",
          content:
            "Server e client generano valori diversi per Date.now(), Math.random(), UUID generation.",
        },
        {
          type: "code",
          language: "tsx",
          content: `// ❌ Causa hydration mismatch
function Component() {
  const randomId = Math.random(); // Diverso su server vs client
  return <div id={randomId}>...</div>;
}

// ✅ Soluzione: useEffect per dati client-only
'use client';

function Component() {
  const [randomId, setRandomId] = useState('');
  
  useEffect(() => {
    setRandomId(Math.random().toString()); // Solo client
  }, []);
  
  return <div id={randomId}>...</div>;
}`,
        },
        {
          type: "callout",
          variant: "warning",
          title: "Causa #2: LocalStorage/SessionStorage",
          content:
            "Queste API esistono solo nel browser. Usarle in render causa mismatch.",
        },
        {
          type: "code",
          language: "tsx",
          content: `// ❌ Causa hydration mismatch
function ThemeToggle() {
  const theme = localStorage.getItem('theme'); // undefined su server
  return <button>{theme}</button>;
}

// ✅ Soluzione: lazy initialization
function ThemeToggle() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') || 'light';
    }
    return 'light'; // Default server
  });
  
  return <button>{theme}</button>;
}`,
        },
        {
          type: "heading",
          content: "suppressHydrationWarning",
        },
        {
          type: "paragraph",
          content:
            "Per casi dove il mismatch è accettabile (es. timestamp che cambia ogni secondo):",
        },
        {
          type: "code",
          language: "tsx",
          content: `<time suppressHydrationWarning>
  {new Date().toLocaleTimeString()}
</time>`,
        },
      ],
    },
    {
      id: "build-errors",
      title: "Errori di Compilazione",
      content: [
        {
          type: "paragraph",
          content:
            "Errori durante npm run build sono spesso più severi perché il codice non viene eseguito per testare. Ecco come affrontarli.",
        },
        {
          type: "heading",
          content: "TypeScript Errors",
        },
        {
          type: "code",
          language: "text",
          content: `error TS2345: Argument of type 'string' is not assignable to 
           parameter of type 'number'.

→ Soluzione: Controlla i tipi, aggiungi parseInt() o conversione esplicita`,
        },
        {
          type: "heading",
          content: "Module Not Found",
        },
        {
          type: "code",
          language: "text",
          content: `Module not found: Can't resolve '@/components/Button'

→ Soluzione: 
1. Verifica il path sia corretto
2. Controlla tsconfig.json:
   "paths": {
     "@/*": ["./*"]
   }`,
        },
        {
          type: "heading",
          content: "ESLint Errors",
        },
        {
          type: "code",
          language: "text",
          content: `'img' element must have 'alt' prop

→ Soluzione: Aggiungi alt text descrittivo
<img src={src} alt="User profile picture" />`,
        },
        {
          type: "callout",
          variant: "success",
          title: "Trovare l'errore",
          content:
            'Usa npm run build 2>&1 | grep -A 5 "error" per filtrare solo gli errori dal lungo output di build.',
        },
      ],
    },
    {
      id: "debugging-strategy",
      title: "Strategia di Debugging",
      content: [
        {
          type: "paragraph",
          content:
            "Quando hai un bug, segui questa checklist sistematica invece di provare cose a caso.",
        },
        {
          type: "heading",
          content: "Checklist Debug",
        },
        {
          type: "list",
          items: [
            "Reproduci il bug consistentemente - se non lo puoi riprodurre, non lo puoi fixare",
            "Leggi l'errore attentamente - spesso dice esattamente il problema",
            "Controlla lo stack trace - trova la linea di codice specifica",
            "Aggiungi console.log prima e dopo il punto di errore",
            "Verifica che i dati siano quelli che ti aspetti",
            "Commenta codice recente - il bug è probabilmente nel codice appena scritto",
            "Cerca pattern simili nel codebase che funzionano",
            "Chiedi a un collega - spiegare il problema aiuta a capirlo",
          ],
        },
        {
          type: "heading",
          content: "Debug con DevTools",
        },
        {
          type: "list",
          items: [
            "Network tab: Verifica API requests/responses",
            "Console tab: Guarda errori JavaScript",
            "React DevTools: Ispeziona props e stato dei componenti",
            "Sources tab: Metti breakpoints nel codice",
            "Performance tab: Identifica slow renders",
          ],
        },
        {
          type: "callout",
          variant: "info",
          title: "Rubber Duck Debugging",
          content:
            'Spiega il bug ad un "paperino" (o un collega) passo dopo passo. Il processo di spiegazione rivela spesso la soluzione.',
        },
      ],
    },
    {
      id: "common-fixes",
      title: "Fix Rapidi Errori Frequenti",
      content: [
        {
          type: "code",
          language: "typescript",
          content: `// ❌ "Cannot read property of undefined"
// → Accedi a proprietà di null/undefined
user.name // user è undefined

// ✅ Fix: Optional chaining
user?.name ?? 'Guest'

// ❌ "X is not a function"
// → Stai chiamando qualcosa che non è funzione
users.map // users è null, non array

// ✅ Fix: Verifica prima di usare
Array.isArray(users) && users.map(...)

// ❌ "Too many re-renders"
// → setState chiamato durante render
setCount(count + 1) // senza useEffect o handler

// ✅ Fix: Usa useEffect o event handler
useEffect(() => {
  setCount(c => c + 1);
}, []);

// ❌ "Invalid hook call"
// → Hook chiamato fuori da componente React
const theme = useTheme(); // in funzione normale

// ✅ Fix: Sposta dentro componente
function MyComponent() {
  const theme = useTheme(); // ✅
  return ...;
}`,
        },
      ],
    },
    {
      id: "debugging-philosophy",
      title: "Filosofia del Debugging",
      content: [
        {
          type: "paragraph",
          content:
            "Il debugging è una disciplina scientifica, non un'arte mistica. Il buon debugger non indovina: forma ipotesi, testa sistematicamente, rifuta quelle sbagliate. Questo approccio riduce il tempo di risoluzione del 70%.",
        },
        {
          type: "heading",
          content: "Il Metodo Scientifico del Debug",
        },
        {
          type: "list",
          items: [
            "Osserva il sintomo: cosa succede vs cosa ti aspetti?",
            "Forma un'ipotesi: perché potrebbe succedere?",
            "Disegna un test per confermare/rifiutare l'ipotesi",
            "Esegui il test: l'ipotesi è corretta?",
            "Se no, torna allo step 2. Se sì, hai trovato la causa.",
            "Fix il problema e verifica che il test passi",
          ],
        },
        {
          type: "callout",
          variant: "tip",
          title: "Rubber Duck Debugging",
          content:
            "Spiega il problema a un paperella di gomma (o un collega). Il solo atto di verbalizzare il problema spesso rivela la soluzione. La mente organizza i pensieri diversamente quando parla.",
        },
        {
          type: "heading",
          content: "Binary Debugging",
        },
        {
          type: "paragraph",
          content:
            "Se il bug è in una codebase grande, usa il metodo divide-et-impera. Commenta metà del codice. Il bug è ancora lì? Se sì, è nella metà attiva. Se no, nella metà commentata. Ripeti finché non isoli la riga colpevole. Complessità: O(log n) invece di O(n).",
        },
      ],
    },
    {
      id: "error-handling-theory",
      title: "Error Handling: Prevenire è Meglio che Curare",
      content: [
        {
          type: "paragraph",
          content:
            "Gli errori sono inevitabili. La qualità di un'app si misura da come gestisce gli errori, non da quanti errori ha. Un'app che crasha è inaccettabile. Un'app che mostra 'Qualcosa è andato storto, riprova' è accettabile.",
        },
        {
          type: "heading",
          content: "Gerarchia degli Errori",
        },
        {
          type: "list",
          items: [
            "Fatal: crash dell'app. Esempio: null reference in render. Gestione: Error Boundary",
            "Errore Recuperabile: feature non funziona ma app continua. Esempio: API timeout. Gestione: retry, fallback UI",
            "Warning: non critico ma da monitorare. Esempio: deprecated API. Gestione: log, alert dev",
            "Info: per debugging. Esempio: performance metrics. Gestione: console, analytics",
          ],
        },
        {
          type: "callout",
          variant: "warning",
          title: "Fail Fast vs Fail Graceful",
          content:
            "In development: fail fast (crash immediato per errori evidenti). In production: fail graceful (degrada funzionalità, mantieni app running). Configura diversamente i due ambienti.",
        },
        {
          type: "heading",
          content: "Monitoring e Alerting",
        },
        {
          type: "paragraph",
          content:
            "Non puoi fixare ciò che non vedi. Strumenti come Sentry, LogRocket, o anche semplici logger custom ti danno visibilità sugli errori in produzione. Alert su: error rate > 1%, errori nuovi, performance degradation.",
        },
      ],
    },
  ],
};
