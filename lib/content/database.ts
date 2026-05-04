import { Chapter } from "@/types";

export const databaseChapter: Chapter = {
  id: "database",
  title: "Database & SQL",
  description:
    "Fondamentali di database relazionali, struttura tabelle per componenti e basi di SQL",
  icon: "Database",
  sections: [
    {
      id: "sql-basics",
      title: "Fondamenti SQL",
      content: [
        {
          type: "paragraph",
          content:
            "SQL (Structured Query Language) è il linguaggio per interagire con database relazionali. Anche usando un ORM come Prisma o una libreria come Supabase, comprendere SQL di base è essenziale per debug e ottimizzazioni.",
        },
        {
          type: "heading",
          content: "CRUD Operations",
        },
        {
          type: "code",
          language: "sql",
          content: `-- CREATE - Inserire dati
INSERT INTO users (name, email, created_at)
VALUES ('Mario Rossi', 'mario@example.com', NOW());

-- READ - Leggere dati
SELECT * FROM users;
SELECT name, email FROM users WHERE id = 1;
SELECT * FROM users ORDER BY created_at DESC LIMIT 10;

-- UPDATE - Modificare dati
UPDATE users 
SET name = 'Mario Bianchi' 
WHERE id = 1;

-- DELETE - Cancellare dati
DELETE FROM users WHERE id = 1;`,
        },
        {
          type: "heading",
          content: "Clausole Importanti",
        },
        {
          type: "list",
          items: [
            "WHERE - Filtro condizionale (WHERE status = 'active')",
            "ORDER BY - Ordinamento (ORDER BY created_at DESC)",
            "LIMIT - Limita risultati (LIMIT 10 OFFSET 20)",
            "JOIN - Unisce tabelle (INNER JOIN, LEFT JOIN)",
            "GROUP BY - Raggruppa per aggregazioni",
            "HAVING - Filtro su gruppi (dopo GROUP BY)",
          ],
        },
        {
          type: "callout",
          variant: "tip",
          title: "Syntax Highlighting",
          content:
            'Usa estensioni VS Code come "SQLTools" o "Database Client" per syntax highlighting e autocompletamento nelle query SQL.',
        },
      ],
    },
    {
      id: "table-design",
      title: "Design delle Tabelle",
      content: [
        {
          type: "paragraph",
          content:
            "Una buona struttura delle tabelle è fondamentale per performance e manutenibilità. Vediamo come progettare tabelle per il nostro use case: salvare componenti UI.",
        },
        {
          type: "heading",
          content: "Tabella components",
        },
        {
          type: "code",
          language: "sql",
          content: `CREATE TABLE components (
    id SERIAL PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    
    -- Identificazione
    name VARCHAR(255) NOT NULL,
    description TEXT,
    
    -- Contenuto
    code TEXT NOT NULL,
    language VARCHAR(50) DEFAULT 'tsx',
    
    -- Categorizzazione
    category VARCHAR(100),
    tags TEXT[],
    
    -- Visibilità
    is_public BOOLEAN DEFAULT FALSE,
    
    -- Versioning
    version INTEGER DEFAULT 1,
    parent_version_id INTEGER REFERENCES components(id),
    
    -- Stats
    view_count INTEGER DEFAULT 0,
    likes_count INTEGER DEFAULT 0,
    download_count INTEGER DEFAULT 0,
    
    -- Timestamps
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);`,
        },
        {
          type: "heading",
          content: "Tipi di Dato PostgreSQL",
        },
        {
          type: "list",
          items: [
            "SERIAL - Auto-increment integer (1, 2, 3...)",
            "UUID - Identificatore unico universale",
            "VARCHAR(n) - Stringa con limite lunghezza",
            "TEXT - Stringa illimitata",
            "BOOLEAN - true/false",
            "INTEGER - Numero intero",
            "TIMESTAMPTZ - Timestamp con timezone",
            "JSONB - JSON binario, queryable",
            "TEXT[] - Array di stringhe",
          ],
        },
        {
          type: "callout",
          variant: "info",
          title: "JSONB vs Relazioni",
          content:
            "JSONB è flessibile ma non valida la struttura. Per dati con schema fisso (es. user profile), preferi colonne separate. Per dati variabili (es. metadata), JSONB è perfetto.",
        },
      ],
    },
    {
      id: "relationships",
      title: "Relazioni tra Tabelle",
      content: [
        {
          type: "paragraph",
          content:
            "Le relazioni sono il cuore dei database relazionali. Definiscono come i dati si collegano tra loro.",
        },
        {
          type: "heading",
          content: "Tipi di Relazioni",
        },
        {
          type: "list",
          items: [
            "One-to-One (1:1) - Un user ha un profile. Un profile appartiene a un user.",
            "One-to-Many (1:N) - Un user ha molti components. Un component ha un user.",
            "Many-to-Many (N:M) - Un component ha molti tags. Un tag ha molti components.",
          ],
        },
        {
          type: "heading",
          content: "One-to-Many: User → Components",
        },
        {
          type: "code",
          language: "sql",
          content: `-- Tabella padre (users esiste già in auth.users)
-- Tabella figlia (components)
CREATE TABLE components (
    id SERIAL PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES auth.users(id),
    name VARCHAR(255),
    code TEXT
);

-- Query: tutti i componenti di un utente
SELECT * FROM components 
WHERE user_id = 'uuid-del-user';`,
        },
        {
          type: "heading",
          content: "Many-to-Many: Components ↔ Tags",
        },
        {
          type: "code",
          language: "sql",
          content: `-- Tabella ponte (junction table)
CREATE TABLE component_tags (
    component_id INTEGER REFERENCES components(id) ON DELETE CASCADE,
    tag_id INTEGER REFERENCES tags(id) ON DELETE CASCADE,
    PRIMARY KEY (component_id, tag_id)
);

-- Query: componenti con tag specifico
SELECT c.* FROM components c
JOIN component_tags ct ON c.id = ct.component_id
JOIN tags t ON t.id = ct.tag_id
WHERE t.name = 'button';`,
        },
        {
          type: "callout",
          variant: "warning",
          title: "ON DELETE CASCADE",
          content:
            "CASCADE elimina automaticamente i record figli quando il padre viene eliminato. Usa con cautela: DELETE FROM users WHERE id = 1 cancella anche tutti i suoi components.",
        },
      ],
    },
    {
      id: "indexes",
      title: "Indici per Performance",
      content: [
        {
          type: "paragraph",
          content:
            "Senza indici, il database deve scansionare tutta la tabella per ogni query (full table scan). Gli indici rendono le query veloci come cercare in un indice di libro.",
        },
        {
          type: "code",
          language: "sql",
          content: `-- Indice su colonna frequentemente filtrata
CREATE INDEX idx_components_user_id 
ON components(user_id);

-- Indice composto (multi-colonna)
CREATE INDEX idx_components_category_public 
ON components(category, is_public);

-- Indice per ricerca testo (pattern matching)
CREATE INDEX idx_components_name_trgm 
ON components USING gin(name gin_trgm_ops);

-- Indice unico (previene duplicati)
CREATE UNIQUE INDEX idx_users_email 
ON users(email);`,
        },
        {
          type: "heading",
          content: "Quando Creare Indici",
        },
        {
          type: "list",
          items: [
            "WHERE clauses frequenti (user_id, status, category)",
            "ORDER BY columns (created_at, priority)",
            "JOIN columns (foreign keys)",
            "Unique constraints (email, username)",
          ],
        },
        {
          type: "callout",
          variant: "warning",
          title: "Trade-off Indici",
          content:
            "Gli indici velocizzano le SELECT ma rallentano INSERT/UPDATE/DELETE. Non indicizzare tabelle piccole (< 1000 righe) o colonne con pochi valori distinti (es. boolean).",
        },
      ],
    },
    {
      id: "supabase-integration",
      title: "Supabase Integration",
      content: [
        {
          type: "paragraph",
          content:
            "Supabase semplifica l'interazione con PostgreSQL, fornendo una API REST/GraphQL e client libraries. Ma la comprensione di SQL rimane essenziale per query complesse.",
        },
        {
          type: "code",
          language: "typescript",
          content: `// Supabase Client: SELECT con filtri
const { data, error } = await supabase
  .from('components')
  .select('*')
  .eq('user_id', user.id)
  .eq('is_public', true)
  .order('created_at', { ascending: false })
  .limit(10);

// Equivale a:
// SELECT * FROM components 
// WHERE user_id = 'xxx' AND is_public = true
// ORDER BY created_at DESC
// LIMIT 10`,
        },
        {
          type: "heading",
          content: "JOIN in Supabase",
        },
        {
          type: "code",
          language: "typescript",
          content: `// Recupera componenti con info utente
const { data } = await supabase
  .from('components')
  .select(\`
    id,
    name,
    code,
    profiles(user_id, username)
  \`)
  .eq('is_public', true);

// Equivale a:
// SELECT c.id, c.name, c.code, p.user_id, p.username
// FROM components c
// JOIN profiles p ON c.user_id = p.user_id
// WHERE c.is_public = true`,
        },
        {
          type: "callout",
          variant: "success",
          title: "RLS: Sicurezza a Livello di Riga",
          content:
            "Supabase Row Level Security permette di definire chi può vedere/modificare quali righe usando politiche SQL. Essenziale per multi-tenant applications.",
        },
      ],
    },
    {
      id: "migrations",
      title: "Migrations e Schema Evolution",
      content: [
        {
          type: "paragraph",
          content:
            "Man mano che l'app cresce, il database deve evolversi. Le migrations tracciano e applicano i cambiamenti in modo controllato.",
        },
        {
          type: "code",
          language: "sql",
          content: `-- Migration: Aggiungi colonna
ALTER TABLE components 
ADD COLUMN preview_url TEXT;

-- Migration: Modifica colonna
ALTER TABLE components 
ALTER COLUMN name TYPE VARCHAR(500);

-- Migration: Aggiungi indice
CREATE INDEX CONCURRENTLY idx_components_created_at 
ON components(created_at);

-- Migration: Crea tabella
CREATE TABLE component_versions (
    id SERIAL PRIMARY KEY,
    component_id INTEGER REFERENCES components(id) ON DELETE CASCADE,
    version_number INTEGER NOT NULL,
    code TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);`,
        },
        {
          type: "heading",
          content: "Best Practices Migrations",
        },
        {
          type: "list",
          items: [
            "Testa sempre migrations in staging prima di produzione",
            "Backup database prima di migration rischiosa",
            "Usa CONCURRENTLY per creare indici (non blocca la tabella)",
            "Documenta lo scopo di ogni migration nei commenti",
            "Mai cancellare colonne usate - deprecale prima",
          ],
        },
      ],
    },
    {
      id: "database-design-theory",
      title: "Teoria del Database Design",
      content: [
        {
          type: "paragraph",
          content:
            "Il design di un database è l'atto più importante nello sviluppo di un'applicazione. Un database mal progettato diventa un collo di bottiglia insormontabile, mentre uno ben pensato scala linearmente con il carico.",
        },
        {
          type: "heading",
          content: "Normalizzazione: Regole d'Oro",
        },
        {
          type: "paragraph",
          content:
            "La normalizzazione elimina la ridondanza e previene anomalie di aggiornamento. 1NF: atomicità dei valori. 2NF: elimina dipendenze parziali. 3NF: elimina dipendenze transitive. BCNF: ogni determinante è chiave candidata.",
        },
        {
          type: "callout",
          variant: "warning",
          title: "Quando Denormalizzare",
          content:
            "La denormalizzazione (introdurre ridondanza di proposito) è valida per performance read-heavy. Ma richiede consistency checks application-side. Non denormalizzare prima di avere problemi reali di performance.",
        },
        {
          type: "heading",
          content: "Indici: Velocità vs Spazio",
        },
        {
          type: "paragraph",
          content:
            "Un indice è un B-Tree che permette ricerche O(log n) invece di O(n). Ma ogni indice rallenta INSERT/UPDATE/DELETE e occupa spazio su disco. Indicizza solo colonne usate in WHERE, JOIN, ORDER BY. Composite indexes sono potenti ma richiedono ordine corretto.",
        },
        {
          type: "heading",
          content: "ACID e Transazioni",
        },
        {
          type: "paragraph",
          content:
            "ACID garantisce integrità: Atomicity (tutto o niente), Consistency (vincoli rispettati), Isolation (transazioni non interferiscono), Durability (commit = persistenza). Usa transazioni per operazioni multi-tabella che devono essere atomiche.",
        },
      ],
    },
    {
      id: "orm-vs-sql",
      title: "ORM vs Query SQL Raw: La Dilemma",
      content: [
        {
          type: "paragraph",
          content:
            "L'ORM (Object-Relational Mapping) promette produttività e type-safety. Le query SQL raw promettono controllo completo e performance. La verità sta nel mezzo: entrambi hanno casi d'uso legittimi.",
        },
        {
          type: "callout",
          variant: "info",
          title: "Vantaggi ORM",
          content:
            "Migrations automatiche, type-safety, query builder composable, relazioni lazy/eager loading, cache di secondo livello. Perfetto per CRUD e operazioni standard.",
        },
        {
          type: "callout",
          variant: "warning",
          title: "Vantaggi SQL Raw",
          content:
            "Query ottimizzate al millimetro, accesso a feature database-specifiche (window functions, CTE complesse), performance predicibile. Necessario per reporting, analytics, query complesse.",
        },
        {
          type: "paragraph",
          content:
            "La strategia ibrida: usa ORM per 90% delle operazioni (CRUD, semplici query). Scendi a SQL raw per il 10% critico (reporting, query complesse, performance bottleneck). Questo è l'approccio pragmatico adottato in ComponentsSite con Supabase.",
        },
      ],
    },
    {
      id: "query-optimization",
      title: "Query Optimization: Dalla Teoria alla Pratica",
      content: [
        {
          type: "paragraph",
          content:
            "Una query lenta può uccidere l'intera applicazione. La differenza tra O(1) e O(n²) diventa drammatica con milioni di record. Ottimizzare query è arte e scienza: comprendere query planner, indici, e strutture dati.",
        },
        {
          type: "heading",
          content: "EXPLAIN ANALYZE: Il Tuo Migliore Amico",
        },
        {
          type: "paragraph",
          content:
            "Prima di ottimizzare, misura. EXPLAIN ANALYZE mostra il piano di esecuzione: quali indici usa, quante righe scansiona, tempi reali. Una query che sembra innocua potrebbe fare full table scan su milioni di righe.",
        },
        {
          type: "code",
          language: "sql",
          content: `-- Esempio di analisi
EXPLAIN ANALYZE 
SELECT * FROM orders 
WHERE user_id = 123 
AND created_at > '2024-01-01';

-- Guarda per:
-- Seq Scan = lento, controlla indici
-- Index Scan = veloce, usa indice
-- Rows Removed by Filter = quante righe scartate`,
        },
        {
          type: "heading",
          content: "N+1 Query Problem",
        },
        {
          type: "paragraph",
          content:
            "Pattern comune: fetch lista di utenti, poi per ogni utente fetch ordini. Con 100 utenti = 101 query. Soluzione: JOIN o eager loading (Prisma: include, SQL: JOIN). Una sola query con tutti i dati.",
        },
        {
          type: "callout",
          variant: "warning",
          title: "SELECT * è un Antipattern",
          content:
            "Seleziona solo colonne necessarie. SELECT * trasferisce dati inutili dal DB all'app, occupa memoria, rallenta serializzazione. Esplicito è meglio: SELECT id, name, email.",
        },
        {
          type: "heading",
          content: "Indici: Quando e Quando No",
        },
        {
          type: "list",
          items: [
            "Crea indici su colonne in WHERE, JOIN, ORDER BY frequenti",
            "Indici composite: ordine importa (a,b) funziona per a, ma non per b solo",
            "Troppi indici rallentano INSERT/UPDATE (devono aggiornare tutti gli indici)",
            "Indici su colonne con poca cardinalità (boolean, status) sono inutili",
            "Partial indexes: indice solo su subset (WHERE status = 'active')",
          ],
        },
      ],
    },
    {
      id: "database-scaling",
      title: "Scaling: Dal Primo Utente al Milionesimo",
      content: [
        {
          type: "paragraph",
          content:
            "Un database che serve 100 utenti è diverso da uno che serve 100,000 concorrenti. Lo scaling può essere verticale (server più potente) o orizzontale (più server). La scelta cambia l'architettura.",
        },
        {
          type: "heading",
          content: "Vertical Scaling (Scale Up)",
        },
        {
          type: "paragraph",
          content:
            "Più CPU, più RAM, SSD più veloci. Semplice, ma ha limiti fisici e costi esponenziali. Fine per MVP e scale medio-piccola. Quando arrivi a 64GB RAM, non puoi andare oltre facilmente.",
        },
        {
          type: "heading",
          content: "Horizontal Scaling (Scale Out)",
        },
        {
          type: "paragraph",
          content:
            "Più istanze del database. Read replicas per query di sola lettura. Sharding per distribuire dati su più server. Complesso ma scala teoricamente all'infinito.",
        },
        {
          type: "callout",
          variant: "info",
          title: "Read Replicas Pattern",
          content:
            "Scrivi sul primary DB, leggi dai replica. 80% delle operazioni sono letture, quindi 3 replica può gestire 4x il carico. Supabase, AWS RDS, PlanetScale offrono replica automatica.",
        },
        {
          type: "heading",
          content: "Caching: Primo Livello di Difesa",
        },
        {
          type: "paragraph",
          content:
            "Il database più veloce è quello che non chiami. Redis per cache distribuita, materialized views per query complesse, applicazione cache per dati raramente cambiati. TTL (time-to-live) bilancia freschezza vs performance.",
        },
        {
          type: "heading",
          content: "Connection Pooling",
        },
        {
          type: "paragraph",
          content:
            "Ogni connessione DB consuma risorse. Con 1000 utenti concorrenti, non vuoi 1000 connessioni. Pooler (PgBouncer, Supabase built-in) mantiene connessioni riutilizzabili. Configura pool size in base a workers dell'app, non agli utenti.",
        },
        {
          type: "callout",
          variant: "success",
          title: "Regola del Premature Optimization",
          content:
            "Non scalare prima di avere problemi. Misura, identifica bottleneck reale, poi ottimizza. shadcn/ui + Next.js + Supabase gestiscono 10k+ utenti senza sharding. La maggior parte delle app non arriva a scala che richiede architettura complessa.",
        },
      ],
    },
    {
      id: "data-modeling-patterns",
      title: "Pattern di Data Modeling Avanzati",
      content: [
        {
          type: "paragraph",
          content:
            "Oltre alle tabelle basic, esistono pattern per casi d'uso specifici: relazioni many-to-many con attributi, hierarchies, versioning, audit trail. Scegliere il pattern giusto semplifica il codice applicativo.",
        },
        {
          type: "heading",
          content: "Many-to-Many con Attributi",
        },
        {
          type: "paragraph",
          content:
            "User-Project è many-to-many. Ma se serve ruolo (owner, editor, viewer) e data di aggiunta? La junction table diventa entità first-class: team_members(user_id, project_id, role, joined_at).",
        },
        {
          type: "heading",
          content: "Soft Delete vs Hard Delete",
        },
        {
          type: "paragraph",
          content:
            "Mai cancellare dati definitivamente. Aggiungi deleted_at timestamp. Filtra WHERE deleted_at IS NULL nelle query standard. Permette recupero, audit trail, referential integrity. GDPR richiede cancellazione fisica su richiesta, ma è raro.",
        },
        {
          type: "code",
          language: "sql",
          content: `-- Soft delete pattern
ALTER TABLE users ADD COLUMN deleted_at TIMESTAMP;

-- Query standard esclude eliminati
SELECT * FROM users WHERE deleted_at IS NULL;

-- Cancellazione logica
UPDATE users SET deleted_at = NOW() WHERE id = 123;`,
        },
        {
          type: "heading",
          content: "Audit Trail con Triggers",
        },
        {
          type: "paragraph",
          content:
            "Chi ha modificato questo record e quando? Tabella audit_logs(user_id, table_name, record_id, old_data, new_data, action, timestamp). Triggers PostgreSQL automatici su INSERT/UPDATE/DELETE. Indispensabile per compliance e debugging.",
        },
        {
          type: "callout",
          variant: "tip",
          title: "JSONB per Schema Flessibile",
          content:
            "PostgreSQL JSONB combina rigidezza SQL con flessibilità NoSQL. Metadata, settings, configurazioni utente: JSONB permette evoluzione senza migration. Indici GIN su JSONB per query veloci su campi nested.",
        },
      ],
    },
  ],
};
