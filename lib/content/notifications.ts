import { Chapter } from "@/types";

export const notificationsChapter: Chapter = {
  id: "notifications",
  title: "Notification System",
  description:
    "Sistema di notifiche in-app real-time con badge, dropdown e azioni interattive",
  icon: "Bell",
  sections: [
    {
      id: "notifications-overview",
      title: "Overview del Sistema",
      content: [
        {
          type: "paragraph",
          content:
            "Il sistema notifiche fornisce feedback istantaneo agli utenti, supportando notifiche in-app con badge, dropdown menu, e azioni interattive (accetta/rifiuta inviti).",
        },
        {
          type: "heading",
          content: "Features",
        },
        {
          type: "list",
          items: [
            "Notifiche in-app con badge rosso sulla campanella",
            "Dropdown menu con lista notifiche recenti",
            "Real-time subscriptions via Supabase",
            "Azioni interattive dirette dalla notifica",
            "Storico completo con paginazione",
          ],
        },
        {
          type: "callout",
          variant: "info",
          title: "Email vs In-App",
          content:
            "Attualmente il sistema supporta solo notifiche in-app. Per aggiungere email, integra Resend/SendGrid con trigger automatici su INSERT nella tabella notifications.",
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
            "La tabella notifications memorizza tutte le notifiche con supporto per azioni interattive.",
        },
        {
          type: "code",
          language: "sql",
          content: `CREATE TABLE notifications (
    id SERIAL PRIMARY KEY,
    user_id UUID NOT NULL,           -- Destinatario
    
    -- Contenuto
    title VARCHAR(255) NOT NULL,
    message TEXT,
    
    -- Categorizzazione
    type VARCHAR(50),                -- invite | info | warning | success
    
    -- Azione interattiva
    action_type VARCHAR(50),         -- accept_team_invite | etc.
    action_data JSONB,               -- { team_member_id: 123 }
    
    -- Stato
    is_read BOOLEAN DEFAULT FALSE,
    read_at TIMESTAMPTZ,
    
    -- Email tracking (per futuro)
    email_sent BOOLEAN DEFAULT FALSE,
    email_sent_at TIMESTAMPTZ,
    
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indici per performance
CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_unread ON notifications(user_id, is_read) WHERE is_read = FALSE;`,
        },
        {
          type: "heading",
          content: "RLS Policies",
        },
        {
          type: "code",
          language: "sql",
          content: `-- Utente vede solo sue notifiche
CREATE POLICY "Users can view own notifications" 
ON notifications FOR SELECT 
USING (auth.uid() = user_id);

-- Sistema può creare notifiche per chiunque
CREATE POLICY "System can insert notifications" 
ON notifications FOR INSERT 
WITH CHECK (true);

-- Utente aggiorna solo sue notifiche
CREATE POLICY "Users can update own notifications" 
ON notifications FOR UPDATE 
USING (auth.uid() = user_id);`,
        },
      ],
    },
    {
      id: "notification-bell",
      title: "Componente NotificationBell",
      content: [
        {
          type: "paragraph",
          content:
            "NotificationBell è il componente principale che mostra il badge e il dropdown delle notifiche. Usa real-time subscriptions per aggiornamenti istantanei.",
        },
        {
          type: "code",
          language: "tsx",
          content: `'use client';

import { useEffect, useState } from 'react';
import { Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';

interface Notification {
  id: number;
  title: string;
  message: string;
  type: string;
  is_read: boolean;
  created_at: string;
}

export function NotificationBell() {
  const supabase = getSupabaseBrowserClient();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  // Real-time subscription
  useEffect(() => {
    const channel = supabase
      .channel('notifications')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'notifications',
        },
        (payload) => {
          setNotifications((prev) => [payload.new as Notification, ...prev]);
          setUnreadCount((count) => count + 1);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  // Fetch iniziale
  useEffect(() => {
    fetchNotifications();
  }, []);

  async function fetchNotifications() {
    const { data } = await supabase
      .from('notifications')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(20);
    
    setNotifications(data || []);
    setUnreadCount(data?.filter(n => !n.is_read).length || 0);
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 h-5 w-5 
                           rounded-full bg-red-500 text-white 
                           text-xs flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>
      
      <DropdownMenuContent align="end" className="w-80">
        {notifications.map((n) => (
          <DropdownMenuItem key={n.id} className="flex flex-col items-start">
            <p className="font-medium">{n.title}</p>
            <p className="text-sm text-muted-foreground">{n.message}</p>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}`,
        },
      ],
    },
    {
      id: "team-invite-flow",
      title: "Esempio: Team Invite Flow",
      content: [
        {
          type: "paragraph",
          content:
            "Vediamo il flusso completo di una notifica di invito team, dalla creazione all'azione.",
        },
        {
          type: "heading",
          content: "Step 1: Owner Invita",
        },
        {
          type: "code",
          language: "typescript",
          content: `// app/user-page/team/page.tsx
async function inviteMember(email: string, role: string) {
  // 1. Crea invito team
  const { data: invite } = await supabase
    .from('team_members')
    .insert({
      user_id: currentUser.id,
      member_email: email,
      role,
      status: 'pending'
    })
    .select()
    .single();
  
  // 2. Crea notifica per invitato
  await supabase.rpc('create_team_invite_notification', {
    p_invitee_email: email,
    p_inviter_name: currentUser.name,
    p_team_member_id: invite.id
  });
}`,
        },
        {
          type: "heading",
          content: "Step 2: Funzione SQL",
        },
        {
          type: "code",
          language: "sql",
          content: `CREATE OR REPLACE FUNCTION create_team_invite_notification(
    p_invitee_email VARCHAR,
    p_inviter_name VARCHAR,
    p_team_member_id INTEGER
)
RETURNS VOID AS $$
DECLARE
    v_invitee_id UUID;
BEGIN
    -- Trova utente con questa email
    SELECT id INTO v_invitee_id
    FROM auth.users
    WHERE email = p_invitee_email;
    
    -- Se esiste, crea notifica
    IF v_invitee_id IS NOT NULL THEN
        INSERT INTO notifications (
            user_id,
            title,
            message,
            type,
            action_type,
            action_data
        ) VALUES (
            v_invitee_id,
            'Team Invitation',
            p_inviter_name || ' ti ha invitato a unirsi al team',
            'invite',
            'accept_team_invite',
            jsonb_build_object(
                'team_member_id', p_team_member_id,
                'inviter_name', p_inviter_name
            )
        );
    END IF;
END;
$$ LANGUAGE plpgsql;`,
        },
        {
          type: "heading",
          content: "Step 3: Utente Accetta",
        },
        {
          type: "code",
          language: "typescript",
          content: `// In NotificationBell, quando utente clicca Accept
async function acceptInvite(notification: Notification) {
  const { team_member_id } = notification.action_data;
  
  // 1. Aggiorna team_members
  await supabase
    .from('team_members')
    .update({
      member_user_id: user.id,
      status: 'active',
      joined_at: new Date().toISOString()
    })
    .eq('id', team_member_id);
  
  // 2. Segna notifica come letta
  await supabase
    .from('notifications')
    .update({ is_read: true, read_at: new Date().toISOString() })
    .eq('id', notification.id);
  
  // 3. Log attività
  await supabase.rpc('log_activity', {
    p_user_id: user.id,
    p_action: 'accepted_invite',
    p_entity_type: 'team_member',
    p_entity_id: team_member_id
  });
}`,
        },
      ],
    },
    {
      id: "mark-as-read",
      title: "Mark as Read",
      content: [
        {
          type: "paragraph",
          content:
            "Implementazione funzione per segnare notifiche come lette, singolarmente o tutte insieme.",
        },
        {
          type: "code",
          language: "sql",
          content: `-- Segna singola notifica come letta
CREATE OR REPLACE FUNCTION mark_notification_read(
    p_notification_id INTEGER,
    p_user_id UUID
)
RETURNS VOID AS $$
BEGIN
    UPDATE notifications
    SET is_read = TRUE,
        read_at = NOW()
    WHERE id = p_notification_id
      AND user_id = p_user_id;
END;
$$ LANGUAGE plpgsql;

-- Segna tutte come lette
CREATE OR REPLACE FUNCTION mark_all_notifications_read(
    p_user_id UUID
)
RETURNS VOID AS $$
BEGIN
    UPDATE notifications
    SET is_read = TRUE,
        read_at = NOW()
    WHERE user_id = p_user_id
      AND is_read = FALSE;
END;
$$ LANGUAGE plpgsql;`,
        },
      ],
    },
    {
      id: "real-time",
      title: "Real-time Updates",
      content: [
        {
          type: "paragraph",
          content:
            "Supabase Realtime permette di ricevere notifiche istantanee senza polling.",
        },
        {
          type: "code",
          language: "typescript",
          content: `// Sottoscrizione a nuove notifiche
const channel = supabase
  .channel('notifications')
  .on(
    'postgres_changes',
    {
      event: 'INSERT',  // O UPDATE, DELETE, *
      schema: 'public',
      table: 'notifications',
      filter: \`user_id=eq.\${user.id}\`,  // Solo tue notifiche
    },
    (payload) => {
      // Esegui quando arriva nuova notifica
      console.log('New notification:', payload.new);
      
      // Aggiorna UI
      fetchNotifications();
      
      // Mostra toast
      toast.success(payload.new.title);
    }
  )
  .subscribe();

// Cleanup quando componente unmounts
return () => {
  supabase.removeChannel(channel);
};`,
        },
        {
          type: "callout",
          variant: "success",
          title: "Performance",
          content:
            "Real-time è più efficiente di polling (fetch ogni X secondi) perché ricevi dati solo quando cambiano, riducendo carico server e latency.",
        },
      ],
    },
    {
      id: "dashboard-indicator",
      title: "Indicatore Dashboard",
      content: [
        {
          type: "paragraph",
          content:
            "Oltre alla campanella, mostra un indicatore anche nell'avatar del profilo in dashboard.",
        },
        {
          type: "code",
          language: "tsx",
          content: `// app/user-page/page.tsx
<div className="relative">
  <Avatar className="h-12 w-12">
    <AvatarImage src={profile?.picture} />
    <AvatarFallback>{displayName[0]}</AvatarFallback>
  </Avatar>
  
  {unreadNotifications > 0 && (
    <span className="absolute -top-1 -right-1 h-5 w-5 
                      rounded-full bg-red-500 
                      animate-pulse flex items-center 
                      justify-center text-white text-xs">
      {unreadNotifications}
    </span>
  )}
</div>`,
        },
      ],
    },
    {
      id: "notification-ux-theory",
      title: "UX delle Notifiche: Quando, Cosa, Come",
      content: [
        {
          type: "paragraph",
          content:
            "Le notifiche sono un double-edged sword. Troppo poche: l'utente perde aggiornamenti importanti. Troppo tante: notification fatigue, l'utente disattiva tutto. Il design delle notifiche richiede psicologia e empatia.",
        },
        {
          type: "heading",
          content: "Gerarchia di Importanza",
        },
        {
          type: "list",
          items: [
            "Critiche: richiedono azione immediata (payment failed, security alert). High priority, persistent",
            "Important: informazioni utili ora (meeting in 5 min, new message). Medium priority, may dismiss",
            "Info: 'nice to know' (someone liked your post). Low priority, ephemeral",
            "Marketing: promozioni, updates. Lowest priority, easily disabled",
          ],
        },
        {
          type: "callout",
          variant: "warning",
          title: "Notification Fatigue",
          content:
            "Quando gli utenti ricevono troppo spam, disattivano tutte le notifiche incluso quelle importanti. Ogni notifica inviata consuma 'social capital' con l'utente. Usale con parsimonia.",
        },
        {
          type: "heading",
          content: "Timing e Frequency",
        },
        {
          type: "paragraph",
          content:
            "Batcha notifiche non-urgenti: invece di 5 notifiche separate per 5 likes, manda una summary '5 persone hanno messo like'. Le notifiche in-app differiscono da push: in-app = instant, push = rispetta quiet hours (9-18).",
        },
        {
          type: "heading",
          content: "Actionable Content",
        },
        {
          type: "paragraph",
          content:
            "Ogni notifica deve permettere un'azione diretta. 'Nuovo messaggio da Marco' con buttons 'Leggi' e 'Rispondi'. Evita notifiche informative passive che richiedono navigazione manuale.",
        },
      ],
    },
    {
      id: "realtime-architecture",
      title: "Architettura Real-Time: WebSockets vs SSE",
      content: [
        {
          type: "paragraph",
          content:
            "Notifiche real-time richiedono tecnologie specifiche. La scelta tra WebSockets, Server-Sent Events (SSE), e polling impatta scalabilità, complessità, e user experience.",
        },
        {
          type: "callout",
          variant: "info",
          title: "WebSockets (Supabase Realtime)",
          content:
            "Connessione bidirezionale persistente. Perfetto per chat, collaborative editing, gaming. Più complesso: gestione connessioni, reconnect logic, horizontal scaling con Redis adapter.",
        },
        {
          type: "callout",
          variant: "tip",
          title: "Server-Sent Events (SSE)",
          content:
            "Connessione unidirezionale server→client su HTTP. Più semplice di WebSockets, auto-reconnect nativo, passa firewall più facilmente. Ideale per notifiche, live updates, progress bars.",
        },
        {
          type: "heading",
          content: "Scalabilità Real-Time",
        },
        {
          type: "paragraph",
          content:
            "Con 10.000 utenti connessi, ogni messaggio broadcast diventa costoso. Soluzioni: fan-out pattern (pub/sub), connection sharding per regione, message queuing (Redis Streams, RabbitMQ).",
        },
        {
          type: "heading",
          content: "Fallback Strategy",
        },
        {
          type: "paragraph",
          content:
            "Non tutti i client supportano real-time. Fallback intelligente: prova WebSocket → SSE → long polling → regular polling. L'utente non deve mai perdere aggiornamenti per problemi tecnici.",
        },
      ],
    },
  ],
};
