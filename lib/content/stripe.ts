import { Chapter } from "@/types";

export const stripeChapter: Chapter = {
  id: "stripe",
  title: "Stripe Integration",
  description:
    "Guida completa all'integrazione Stripe per billing, subscription management e webhook handling",
  icon: "CreditCard",
  sections: [
    {
      id: "stripe-architecture",
      title: "Architettura Billing",
      content: [
        {
          type: "paragraph",
          content:
            'L\'integrazione Stripe in ComponentsSite segue il pattern "hosted checkout": Stripe gestisce tutto il flusso di pagamento, tu ricevi notifiche via webhook.',
        },
        {
          type: "code",
          language: "text",
          content: `┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│   User Browser  │────▶│  Next.js App     │────▶│  Stripe APIs    │
│                 │◀────│  (React + API)   │◀────│                 │
└─────────────────┘     └──────────────────┘     └─────────────────┘
         │                       │
         │                       ▼
         │              ┌──────────────────┐
         │              │   Supabase DB    │
         └─────────────▶│  (Subscriptions  │
                        │   Invoices)      │
                        └──────────────────┘`,
        },
        {
          type: "heading",
          content: "Flusso Completo",
        },
        {
          type: "list",
          items: [
            'Utente clicca "Upgrade" nel tuo sito',
            "Next.js API crea Stripe Checkout Session",
            "Redirect a Stripe Checkout (hosted)",
            "Utente inserisce dati carta su Stripe",
            "Stripe reindirizza a success/cancel URL",
            "Webhook notifica pagamento riuscito",
            "Database aggiornato con subscription attiva",
          ],
        },
        {
          type: "callout",
          variant: "info",
          title: "PCI Compliance",
          content:
            "Con hosted checkout, Stripe gestisce dati sensibili. Tu non tocchi mai numeri di carta = zero responsabilità PCI.",
        },
      ],
    },
    {
      id: "setup-stripe",
      title: "Setup e Configurazione",
      content: [
        {
          type: "heading",
          content: "1. Installa Dipendenze",
        },
        {
          type: "code",
          language: "bash",
          content: `npm install @stripe/stripe-js @stripe/react-stripe-js stripe`,
        },
        {
          type: "heading",
          content: "2. Variabili Ambiente",
        },
        {
          type: "code",
          language: "bash",
          content: `# .env.local
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_APP_URL=http://localhost:3000`,
        },
        {
          type: "heading",
          content: "3. Configura Stripe",
        },
        {
          type: "code",
          language: "typescript",
          content: `// lib/stripe.ts
import Stripe from 'stripe';

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-12-18.acacia',
});

// Client-side (browser)
import { loadStripe } from '@stripe/stripe-js';

export const getStripe = () => {
  const stripePromise = loadStripe(
    process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
  );
  return stripePromise;
};`,
        },
      ],
    },
    {
      id: "checkout-session",
      title: "Checkout Session API",
      content: [
        {
          type: "paragraph",
          content:
            "Il cuore dell'integrazione è l'API route che crea una Stripe Checkout Session. Questa route deve essere server-side per proteggere le API keys.",
        },
        {
          type: "code",
          language: "typescript",
          content: `// app/api/stripe/checkout-session/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function POST(req: NextRequest) {
  try {
    // 1. Autentica utente
    const supabase = await createSupabaseServerClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    // 2. Recupera piano dal database
    const { planId, billingPeriod } = await req.json();
    const { data: plan } = await supabase
      .from('plans')
      .select('*')
      .eq('id', planId)
      .single();
    
    // 3. Crea o recupera Stripe Customer
    let customerId = existingCustomer?.stripe_customer_id;
    if (!customerId) {
      const customer = await stripe.customers.create({
        email: user.email,
        metadata: { user_id: user.id }
      });
      customerId = customer.id;
    }
    
    // 4. Crea Checkout Session
    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      line_items: [{
        price_data: {
          currency: 'usd',
          product_data: { name: plan.name },
          unit_amount: plan.price_monthly * 100, // centesimi
          recurring: { interval: 'month' }
        },
        quantity: 1
      }],
      mode: 'subscription',
      success_url: \`\${process.env.NEXT_PUBLIC_APP_URL}/user-page/billing?success=true\`,
      cancel_url: \`\${process.env.NEXT_PUBLIC_APP_URL}/user-page/billing?canceled=true\`,
      metadata: {
        user_id: user.id,
        plan_id: planId
      }
    });
    
    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error('Checkout error:', error);
    return NextResponse.json(
      { error: 'Failed to create checkout' },
      { status: 500 }
    );
  }
}`,
        },
        {
          type: "callout",
          variant: "warning",
          title: "Prezzi Lato Server",
          content:
            "I prezzi devono essere calcolati lato server, mai nel browser. Altrimenti un utente potrebbe modificare JavaScript e pagare $0.01.",
        },
      ],
    },
    {
      id: "webhook-handling",
      title: "Webhook Events",
      content: [
        {
          type: "paragraph",
          content:
            "I webhook sono notifiche che Stripe invia al tuo server quando succedono eventi (pagamento riuscito, subscription cancellata, etc.).",
        },
        {
          type: "code",
          language: "typescript",
          content: `// app/api/stripe/webhook/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function POST(req: NextRequest) {
  const payload = await req.text();
  const signature = req.headers.get('stripe-signature')!;
  
  try {
    // Verifica firma webhook (sicurezza)
    const event = stripe.webhooks.constructEvent(
      payload,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
    
    const supabase = await createSupabaseServerClient();
    
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object;
        const { user_id, plan_id } = session.metadata;
        
        // Salva subscription nel database
        await supabase.from('subscriptions').upsert({
          user_id,
          plan_id: parseInt(plan_id),
          status: 'active',
          stripe_subscription_id: session.subscription,
          stripe_customer_id: session.customer,
          current_period_start: new Date().toISOString(),
          current_period_end: new Date(
            Date.now() + 30 * 24 * 60 * 60 * 1000
          ).toISOString()
        });
        break;
      }
      
      case 'invoice.paid': {
        const invoice = event.data.object;
        // Crea record fattura pagata
        await supabase.from('invoices').insert({
          user_id: invoice.customer,
          amount: invoice.amount_paid,
          status: 'paid',
          stripe_invoice_id: invoice.id
        });
        break;
      }
      
      case 'customer.subscription.deleted': {
        const subscription = event.data.object;
        // Disattiva subscription
        await supabase
          .from('subscriptions')
          .update({ status: 'canceled' })
          .eq('stripe_subscription_id', subscription.id);
        break;
      }
    }
    
    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { error: 'Webhook processing failed' },
      { status: 400 }
    );
  }
}`,
        },
        {
          type: "heading",
          content: "Testing Webhook Locale",
        },
        {
          type: "code",
          language: "bash",
          content: `# Installa Stripe CLI
npm install -g stripe

# Login
stripe login

# Forward webhook a localhost
stripe listen --forward-to localhost:3000/api/stripe/webhook

# Copia il secret mostrato (whsec_...) in .env.local
# STRIPE_WEBHOOK_SECRET=whsec_...`,
        },
      ],
    },
    {
      id: "database-schema",
      title: "Schema Database Billing",
      content: [
        {
          type: "paragraph",
          content:
            "Per tracciare subscription e fatture, servono tabelle dedicate. Ecco lo schema completo.",
        },
        {
          type: "code",
          language: "sql",
          content: `-- Tabella piani (popolata manualmente)
CREATE TABLE plans (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price_monthly INTEGER,      -- in centesimi
  price_yearly INTEGER,
  features TEXT[],
  is_popular BOOLEAN DEFAULT FALSE,
  stripe_price_id TEXT,
  stripe_price_yearly_id TEXT
);

-- Tabella subscriptions
CREATE TABLE subscriptions (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id),
  plan_id INTEGER REFERENCES plans(id),
  status VARCHAR(50),         -- active, canceled, past_due
  billing_period VARCHAR(20), -- monthly, yearly
  
  current_period_start TIMESTAMPTZ,
  current_period_end TIMESTAMPTZ,
  canceled_at TIMESTAMPTZ,
  
  stripe_subscription_id TEXT,
  stripe_customer_id TEXT,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabella invoices
CREATE TABLE invoices (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id),
  subscription_id INTEGER REFERENCES subscriptions(id),
  
  amount INTEGER,             -- centesimi
  currency VARCHAR(3),
  status VARCHAR(50),         -- paid, open, void
  description TEXT,
  
  stripe_invoice_id TEXT,
  invoice_url TEXT,           -- link PDF
  
  created_at TIMESTAMPTZ DEFAULT NOW()
);`,
        },
        {
          type: "callout",
          variant: "tip",
          title: "Stripe IDs come Primary Key?",
          content:
            "No. Usa sempre un ID interno (SERIAL/UUID) e memorizza stripe_subscription_id come campo separato. Stripe IDs potrebbero cambiare o essere ri-generati.",
        },
      ],
    },
    {
      id: "customer-portal",
      title: "Customer Portal",
      content: [
        {
          type: "paragraph",
          content:
            "Stripe fornisce un Customer Portal self-hosted dove gli utenti possono gestire le proprie subscription: cambiare piano, aggiornare metodo di pagamento, vedere fatture.",
        },
        {
          type: "code",
          language: "typescript",
          content: `// app/api/stripe/create-portal-session/route.ts

export async function POST(req: NextRequest) {
  try {
    const supabase = await createSupabaseServerClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    // Recupera customer ID dal database
    const { data: sub } = await supabase
      .from('subscriptions')
      .select('stripe_customer_id')
      .eq('user_id', user.id)
      .single();
    
    if (!sub?.stripe_customer_id) {
      return NextResponse.json(
        { error: 'No customer found' },
        { status: 400 }
      );
    }
    
    // Crea portal session
    const session = await stripe.billingPortal.sessions.create({
      customer: sub.stripe_customer_id,
      return_url: \`\${process.env.NEXT_PUBLIC_APP_URL}/user-page/billing\`,
    });
    
    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error('Portal error:', error);
    return NextResponse.json(
      { error: 'Failed to create portal' },
      { status: 500 }
    );
  }
}`,
        },
      ],
    },
    {
      id: "testing",
      title: "Testing e Carte Test",
      content: [
        {
          type: "heading",
          content: "Carte Test Stripe",
        },
        {
          type: "list",
          items: [
            "4242 4242 4242 4242 - Pagamento riuscito sempre",
            "4000 0000 0000 0002 - Carta declinata",
            "4000 0000 0000 9995 - Fondi insufficienti",
            "4000 0000 0000 3220 - Richiede 3D Secure",
          ],
        },
        {
          type: "heading",
          content: "Trigger Eventi Test",
        },
        {
          type: "code",
          language: "bash",
          content: `# Trigger eventi con Stripe CLI
stripe trigger checkout.session.completed
stripe trigger invoice.paid
stripe trigger invoice.payment_failed
stripe trigger customer.subscription.updated
stripe trigger customer.subscription.deleted`,
        },
        {
          type: "callout",
          variant: "success",
          title: "Ambiente di Test vs Live",
          content:
            "Stripe ha due ambienti completamente separati. Chiavi pk_test_... vs pk_live_... Non c'è rischio di testare in produzione se usi le chiavi test.",
        },
      ],
    },
    {
      id: "billing-architecture",
      title: "Architettura Billing: Teoria e Best Practices",
      content: [
        {
          type: "paragraph",
          content:
            "Il billing è uno dei sistemi più critici in un'app. Un bug nel pagamento = perdita di revenue o clienti arrabbiati. Richiede precisione matematica, audit trail completo, e handling di casi edge complessi.",
        },
        {
          type: "heading",
          content: "Idempotenza: La Regola d'Oro",
        },
        {
          type: "paragraph",
          content:
            "Ogni operazione di pagamento deve essere idempotente. Se l'utente clicca 'paga' due volte per errore, deve essere addebitato una sola volta. Stripe supporta idempotency keys: stessa key = stessa operazione.",
        },
        {
          type: "callout",
          variant: "warning",
          title: "Race Conditions",
          content:
            "Due webhook simultanei per lo stesso evento? Lock distribuito (Redis) o unique constraints nel database. Mai processare lo stesso pagamento due volte.",
        },
        {
          type: "heading",
          content: "Eventual Consistency",
        },
        {
          type: "paragraph",
          content:
            "Il tuo DB e Stripe sono due sistemi separati. Un pagamento può successare su Stripe ma fallire nel tuo DB (network timeout). Implementa: retry logic con exponential backoff, dead letter queue per eventi falliti, reconciliation job periodico.",
        },
        {
          type: "heading",
          content: "Audit Trail Legale",
        },
        {
          type: "paragraph",
          content:
            "Le autorità fiscali richiedono tracciabilità completa. Ogni transazione deve avere: timestamp, IP client, user agent, amount, currency, payment method, Stripe charge ID, customer ID. Conserva per 7-10 anni a seconda della giurisdizione.",
        },
      ],
    },
    {
      id: "subscription-models",
      title: "Modelli di Business: Subscription vs One-time",
      content: [
        {
          type: "paragraph",
          content:
            "La scelta del modello di pricing impatta l'intera architettura. Subscription (SaaS) genera MRR predicibile ma richiede handling di upgrade/downgrade, pause, cancellations. One-time è più semplice ma revenue sporadica.",
        },
        {
          type: "heading",
          content: "Subscription Lifecycle",
        },
        {
          type: "list",
          items: [
            "Trial → Active: prima fattura alla fine del trial",
            "Active → Past_due: retry automatico per 3-4 giorni, poi grace period",
            "Past_due → Canceled: dunning management (email reminder)",
            "Upgrade: prorated charges, immediate access a nuovi feature",
            "Downgrade: applica al prossimo billing cycle, no refund",
            "Pause: billing sospeso, accesso limitato o mantenuto",
          ],
        },
        {
          type: "callout",
          variant: "info",
          title: "Grandfathering",
          content:
            "Quando aumenti i prezzi, clienti esistenti restano sul vecchio piano (grandfathering). Implementa con Stripe price IDs diversi per ogni cohort. Mai cambiare prezzo a clienti attivi senza consent.",
        },
        {
          type: "heading",
          content: "Revenue Recognition",
        },
        {
          type: "paragraph",
          content:
            "Accounting standards (GAAP/IFRS) richiedono revenue recognition nel periodo corretto. Un pagamento annuale di €1200 non è revenue del mese 1: è €100/mese per 12 mesi. Implementa deferred revenue nel tuo sistema contabile.",
        },
        {
          type: "heading",
          content: "Tax Compliance",
        },
        {
          type: "paragraph",
          content:
            "VAT/GST varia per paese, stato, tipo prodotto. Stripe Tax calcola automaticamente, ma devi configurare tax codes corretti. Digital products: solitamente tassati nel paese del cliente (B2C) o del seller (B2B con VAT ID).",
        },
      ],
    },
  ],
};
