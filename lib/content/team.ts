import { Chapter } from "@/types";

export const teamChapter: Chapter = {
  id: "team",
  title: "Team System",
  description:
    "Sistema di collaborazione team con inviti via email, ruoli gerarchici e gestione permessi",
  icon: "Users",
  sections: [
    {
      id: "team-overview",
      title: "Overview del Sistema Team",
      content: [
        {
          type: "paragraph",
          content:
            "Il sistema team permette agli utenti di collaborare sui componenti, condividendo accesso in modo controllato tramite ruoli gerarchici.",
        },
        {
          type: "heading",
          content: "Flusso Collaborazione",
        },
        {
          type: "list",
          items: [
            "Owner invita membro via email",
            "Invitato riceve notifica in-app (ed email opzionale)",
            "Invitato accetta/rifiuta invito",
            "Membro attivo ha accesso ai componenti del team",
            "Owner può cambiare ruoli o rimuovere membri",
          ],
        },
        {
          type: "callout",
          variant: "info",
          title: "1 User = 1 Team",
          content:
            "Nella versione attuale, ogni utente è owner di un team e membro di al massimo un altro team. Per multi-team avanzato serve tabella teams separata.",
        },
      ],
    },
    {
      id: "roles",
      title: "Ruoli e Permessi",
      content: [
        {
          type: "paragraph",
          content:
            "Quattro ruoli gerarchici con permessi decrescenti. Owner ha controllo completo, Viewer solo lettura.",
        },
        {
          type: "heading",
          content: "1. Owner",
        },
        {
          type: "code",
          language: "typescript",
          content: `{
  role: 'owner',
  permissions: {
    billing: true,           // Gestisce pagamenti
    team_management: true,  // Invita/rimuove membri
    delete_team: true,      // Elimina team completo
    components: {
      create: true,
      read: true,
      update: true,
      delete: true
    }
  }
}`,
        },
        {
          type: "heading",
          content: "2. Admin",
        },
        {
          type: "code",
          language: "typescript",
          content: `{
  role: 'admin',
  permissions: {
    billing: false,          // Non vede billing
    team_management: true,   // Gestisce membri
    delete_team: false,      // Non può eliminare
    components: {
      create: true,
      read: true,
      update: true,          // Può modificare tutti i componenti
      delete: true
    }
  }
}`,
        },
        {
          type: "heading",
          content: "3. Member",
        },
        {
          type: "code",
          language: "typescript",
          content: `{
  role: 'member',
  permissions: {
    billing: false,
    team_management: false,
    components: {
      create: true,           // Crea propri componenti
      read: true,
      update: true,           // Modifica solo i propri
      delete: true            // Elimina solo i propri
    }
  }
}`,
        },
        {
          type: "heading",
          content: "4. Viewer",
        },
        {
          type: "code",
          language: "typescript",
          content: `{
  role: 'viewer',
  permissions: {
    billing: false,
    team_management: false,
    components: {
      create: false,          // Solo lettura
      read: true,
      update: false,
      delete: false
    }
  }
}`,
        },
      ],
    },
    {
      id: "database-schema",
      title: "Schema Database",
      content: [
        {
          type: "paragraph",
          content:
            "La tabella team_members traccia relazioni tra utenti con stati e ruoli.",
        },
        {
          type: "code",
          language: "sql",
          content: `CREATE TABLE team_members (
    id SERIAL PRIMARY KEY,
    
    -- Chi invita (owner)
    user_id UUID NOT NULL REFERENCES auth.users(id),
    
    -- Chi viene invitato
    member_user_id UUID REFERENCES auth.users(id),
    member_email VARCHAR(255),
    
    -- Ruolo e stato
    role VARCHAR(50),       -- owner | admin | member | viewer
    status VARCHAR(50),     -- pending | active | inactive
    
    -- Timestamps
    invited_at TIMESTAMPTZ DEFAULT NOW(),
    joined_at TIMESTAMPTZ
);`,
        },
        {
          type: "heading",
          content: "RLS Policies",
        },
        {
          type: "code",
          language: "sql",
          content: `-- Vedi solo il tuo team
CREATE POLICY "Users can view own team" 
ON team_members FOR SELECT 
USING (auth.uid() = user_id OR auth.uid() = member_user_id);

-- Solo owner gestisce team
CREATE POLICY "Users can manage own team" 
ON team_members FOR ALL 
USING (auth.uid() = user_id);`,
        },
      ],
    },
    {
      id: "invite-flow",
      title: "Flusso Invito",
      content: [
        {
          type: "heading",
          content: "Step 1: Creare Invito",
        },
        {
          type: "code",
          language: "typescript",
          content: `// Owner invita membro
const { data } = await supabase
  .from('team_members')
  .insert({
    user_id: currentUser.id,           // Owner
    member_email: 'colleague@example.com',
    role: 'member',                    // o 'viewer'
    status: 'pending',
    invited_at: new Date().toISOString()
  });

// Trigger: crea notifica per invitato se esiste nel sistema
await supabase.rpc('create_team_invite_notification', {
  p_invitee_email: 'colleague@example.com',
  p_inviter_name: currentUser.name,
  p_team_member_id: data.id
});`,
        },
        {
          type: "heading",
          content: "Step 2: Accettare Invito",
        },
        {
          type: "code",
          language: "typescript",
          content: `// Invitato accetta dalla notifica
await supabase
  .from('team_members')
  .update({
    member_user_id: invitedUser.id,  // Popola l'ID
    status: 'active',
    joined_at: new Date().toISOString()
  })
  .eq('member_email', invitedUser.email)
  .eq('status', 'pending');`,
        },
        {
          type: "heading",
          content: "Step 3: Accesso Componenti",
        },
        {
          type: "code",
          language: "sql",
          content: `-- Componenti visibili al membro (RLS policy)
SELECT * FROM components 
WHERE user_id = 'owner-id'  -- Componenti dell'owner
   OR user_id = 'member-id'; -- O proprie`,
        },
      ],
    },
    {
      id: "ui-implementation",
      title: "Implementazione UI",
      content: [
        {
          type: "paragraph",
          content:
            "La pagina team (/user-page/team) include: stats cards, invite form, members list, e role management.",
        },
        {
          type: "code",
          language: "tsx",
          content: `// Stats Cards
<div className="grid gap-4 md:grid-cols-3">
  <Card>
    <CardHeader>Total Members</CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{members.length}/5</div>
      <p className="text-xs text-muted-foreground">
        Max per Pro plan
      </p>
    </CardContent>
  </Card>
  
  <Card>
    <CardHeader>Active</CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">
        {members.filter(m => m.status === 'active').length}
      </div>
    </CardContent>
  </Card>
  
  <Card>
    <CardHeader>Pending</CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">
        {members.filter(m => m.status === 'pending').length}
      </div>
    </CardContent>
  </Card>
</div>`,
        },
        {
          type: "heading",
          content: "Invite Form",
        },
        {
          type: "code",
          language: "tsx",
          content: `// Form invito con validazione limite piano
<form onSubmit={handleInvite}>
  <Input
    type="email"
    placeholder="colleague@company.com"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
  />
  
  <Select value={role} onValueChange={setRole}>
    <SelectTrigger>Seleziona ruolo</SelectTrigger>
    <SelectContent>
      <SelectItem value="member">Member</SelectItem>
      <SelectItem value="viewer">Viewer</SelectItem>
    </SelectContent>
  </Select>
  
  <Button 
    type="submit"
    disabled={members.length >= maxMembers}
  >
    Send Invite
  </Button>
</form>`,
        },
      ],
    },
    {
      id: "email-invites",
      title: "Email Invites (Opzionale)",
      content: [
        {
          type: "paragraph",
          content:
            "Per inviare email reali agli invitati, integra un servizio email come Resend o SendGrid.",
        },
        {
          type: "code",
          language: "typescript",
          content: `// app/api/send-invite/route.ts
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  const { email, inviteLink, inviterName } = await req.json();
  
  await resend.emails.send({
    from: 'ComponentsSite <invites@yourdomain.com>',
    to: email,
    subject: \`\${inviterName} ti ha invitato in un team\`,
    html: \`
      <h1>Team Invitation</h1>
      <p>\${inviterName} ti ha invitato a collaborare su ComponentsSite.</p>
      <a href="\${inviteLink}" 
         style="background: #0070f3; color: white; padding: 12px 24px;">
        Accetta Invito
      </a>
    \`
  });
  
  return Response.json({ sent: true });
}`,
        },
      ],
    },
    {
      id: "rbac-theory",
      title: "RBAC: Role-Based Access Control",
      content: [
        {
          type: "paragraph",
          content:
            "Il controllo degli accessi è la base della sicurezza multi-utente. RBAC (Role-Based Access Control) assegna permessi ai ruoli, non agli individui. Questo scala meglio: cambiare i permessi di un ruolo aggiorna tutti gli utenti con quel ruolo.",
        },
        {
          type: "heading",
          content: "Gerarchia di Ruoli Tipica",
        },
        {
          type: "list",
          items: [
            "Owner: pieno controllo, solo uno per team. Non cancellabile, trasferibile",
            "Admin: gestisce membri, billing, settings. Non può cancellare team",
            "Editor: crea e modifica risorse. Non gestisce membri",
            "Viewer: solo lettura. Ideale per stakeholder esterni",
            "Guest: accesso temporaneo a risorse specifiche",
          ],
        },
        {
          type: "callout",
          variant: "warning",
          title: "Principle of Least Privilege",
          content:
            "Ogni utente dovrebbe avere il minimo accesso necessario per il suo lavoro. Un editor non ha bisogno di vedere billing. Un viewer non ha bisogno di export dati. Limita il blast radius di account compromise.",
        },
        {
          type: "heading",
          content: "Permission Granularity",
        },
        {
          type: "paragraph",
          content:
            "Ruoli sono macro-categorie. I permessi sono azioni specifiche: 'components:read', 'components:create', 'components:delete', 'team:invite', 'billing:view'. Questo permette custom roles (es: 'Content Manager' = read+create, no delete).",
        },
        {
          type: "heading",
          content: "Access Control Checks",
        },
        {
          type: "paragraph",
          content:
            "Verifica permessi a più livelli: UI (nascondi botoni se non autorizzato), API (reject unauthorized requests), Database (RLS policies). Mai fidarti solo del client: sempre verifica server-side.",
        },
      ],
    },
    {
      id: "collaboration-patterns",
      title: "Pattern di Collaborazione Real-Time",
      content: [
        {
          type: "paragraph",
          content:
            "La collaborazione multi-utente è complessa. Stesso documento modificato contemporaneamente = race conditions. Due approcci: pessimistic locking (uno solo edita) o operational transforms (edita simultanea, merge automatico).",
        },
        {
          type: "heading",
          content: "Operational Transform (OT)",
        },
        {
          type: "paragraph",
          content:
            "Algoritmo che risolve conflitti in tempo reale. Utente A cancella paragrafo 2, utente B aggiunge testo in paragrafo 2. OT trasforma le operazioni in modo che entrambe vengano applicate correttamente. Usato da Google Docs, Figma.",
        },
        {
          type: "callout",
          variant: "tip",
          title: "Conflict-Free Replicated Data Types (CRDTs)",
          content:
            "Alternativa moderna a OT. CRDTs garantiscono che, indipendentemente dall'ordine delle operazioni, il risultato finale è identico. Più semplice da implementare, non richiedono central server. Yjs è una libreria CRDT popolare.",
        },
        {
          type: "heading",
          content: "Presenza e Awareness",
        },
        {
          type: "paragraph",
          content:
            "Mostra chi è online, cosa sta facendo, dove è posizionato. Cursori colorati, avatar in toolbar, 'Marco sta modificando...'. Reduces sense of isolation, increases accountability, prevents accidental overwrites.",
        },
        {
          type: "heading",
          content: "Activity History",
        },
        {
          type: "paragraph",
          content:
            "Audit log di tutte le azioni: chi ha fatto cosa, quando, da quale IP. Necessario per: debugging (chi ha rotto questo?), compliance (chi ha accessato dati GDPR?), reversibilità (undo di operazioni destructive).",
        },
      ],
    },
  ],
};
