/* ============================================================
   POST /api/liberacao/ · cadastro das páginas gratuitas (Kit Gestão F4 e
   Zigomático Descomplicado). A equipe libera o acesso pelo WhatsApp.

   Mesmo contrato das outras rotas de lead: encaminha ao LEAD_WEBHOOK_URL
   e, sem ele, só registra no log. O evento do Meta é `Lead`, sem valor:
   cadastro gratuito nunca pode contar como Purchase.
   ============================================================ */

import { NextResponse } from 'next/server';
import { sendLeadEvent } from '@/lib/tracking/lead';
import { ipDe } from '@/lib/assistente/rate-limit';
import {
  LIBERACOES,
  ehSlugLiberacao,
  emailValido,
  nomeValido,
  telefoneValido,
} from '@/components/liberacao/config';

export const runtime = 'nodejs';

/* Rate limit em memória por IP (ver a ressalva em lib/assistente/rate-limit.ts). */
const WINDOW_MS = 60_000;
const MAX_REQ = 10;
const buckets = new Map<string, number[]>();
function limitado(ip: string): boolean {
  const now = Date.now();
  const hits = (buckets.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  buckets.set(ip, hits);
  if (buckets.size > 5000) buckets.clear();
  return hits.length > MAX_REQ;
}

const texto = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

function recusa(error: string, status: number) {
  return NextResponse.json({ ok: false, error }, { status });
}

export async function POST(req: Request) {
  const ip = ipDe(req);
  if (limitado(ip)) return recusa('rate_limited', 429);

  let body: {
    produto?: unknown;
    aceite?: unknown;
    contato?: Record<string, unknown>;
    tracking?: Record<string, unknown>;
  } | null;
  try {
    body = await req.json();
  } catch {
    return recusa('invalid_json', 400);
  }

  const slug = body?.produto;
  if (!ehSlugLiberacao(slug)) return recusa('invalid_product', 400);

  const contato = {
    nome: texto(body?.contato?.nome, 120),
    whatsapp: texto(body?.contato?.whatsapp, 30),
    email: texto(body?.contato?.email, 200),
  };
  if (!nomeValido(contato.nome) || !telefoneValido(contato.whatsapp) || !emailValido(contato.email)) {
    return recusa('missing_fields', 400);
  }
  if (body?.aceite !== true) return recusa('missing_consent', 400);

  const produto = LIBERACOES[slug];
  const lead = {
    produto: slug,
    origem: produto.origem,
    pagina: produto.pagina,
    contato,
    aceite: true,
    recebidoEm: new Date().toISOString(),
  };

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(lead),
        signal: AbortSignal.timeout(5000),
      });
      if (!res.ok) console.error('[liberacao] webhook respondeu', res.status);
    } catch (err) {
      console.error('[liberacao] webhook falhou:', err);
    }
  } else {
    console.log('[liberacao] LEAD_WEBHOOK_URL não definido. Lead recebido:', JSON.stringify(lead));
  }

  const eventId = texto(body?.tracking?.eventId, 80);
  if (eventId) {
    const result = await sendLeadEvent({
      slug,
      pagePath: produto.pagina,
      eventId,
      source: 'liberacao-gratuita',
      identity: {
        email: contato.email,
        phone: contato.whatsapp,
        visitorId: texto(body?.tracking?.visitor_id, 200) || null,
        fbp: texto(body?.tracking?.fbp, 200) || null,
        fbc: texto(body?.tracking?.fbc, 500) || null,
        ip: ip === 'desconhecido' ? null : ip,
        userAgent: req.headers.get('user-agent'),
      },
    });
    if (!result.ok) console.error('[liberacao] CAPI Lead falhou', result.status);
  }

  return NextResponse.json({ ok: true });
}
