/* ============================================================
   Envio dos cadastros gratuitos ao CRM NEXUS ROI (empresa FELICE ACADEMY
   cliente da ROI POSITIVO). Só servidor.

   Cada produto tem o próprio formulário no NEXUS, e por isso a própria
   variável. Nunca usar aqui a LEAD_WEBHOOK_URL genérica: ela é das outras
   rotas de lead e misturaria os pontos de captura.

   Nada aqui lança erro nem loga dado pessoal ou a URL do webhook (ela é o
   segredo do formulário).
   ============================================================ */

import { LIBERACOES, type Atribuicao, type SlugLiberacao } from '@/components/liberacao/config';
import { SITE_URL } from '@/lib/tracking/config';

const VARIAVEL: Record<SlugLiberacao, string> = {
  kitgestaof4: 'NEXUS_LEAD_WEBHOOK_URL_KIT_GESTAO_F4',
  'masterclass-zigomatico': 'NEXUS_LEAD_WEBHOOK_URL_MASTERCLASS_ZIGOMATICO',
};

/** Produto padrão de cada formulário no NEXUS, escrito igual ao de lá. Não é o
 *  nome exibido no site e no WhatsApp, que fica em LIBERACOES. */
const PRODUTO_NO_NEXUS: Record<SlugLiberacao, string> = {
  kitgestaof4: 'Kit gestão',
  'masterclass-zigomatico': 'Masterclass Zigomático',
};

/** Prazo total, somando os redirects. O NEXUS levou de 6,3 a 6,9 s no teste
 *  real de 29/12/2026; o visitante não espera por isso. */
const TIMEOUT_MS = 10_000;
const MAX_REDIRECTS = 2;

const semWww = (host: string) => host.replace(/^www\./, '');

/** Só com/sem `www` do mesmo domínio, na mesma porta e sem cair para http. */
function redirectPermitido(de: URL, para: URL): boolean {
  return (
    semWww(de.hostname) === semWww(para.hostname) &&
    de.port === para.port &&
    (para.protocol === de.protocol || (de.protocol === 'http:' && para.protocol === 'https:'))
  );
}

/** POST que segue 307/308 à mão, para o lead nunca ir parar em outro domínio. */
async function postar(destino: string, corpo: string): Promise<string | null> {
  const signal = AbortSignal.timeout(TIMEOUT_MS);
  let url = new URL(destino);
  for (let i = 0; ; i++) {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: corpo,
      redirect: 'manual',
      cache: 'no-store',
      signal,
    });
    if (res.ok) return null;
    const location = res.headers.get('location');
    if ((res.status !== 307 && res.status !== 308) || !location) return `status ${res.status}`;
    const proxima = new URL(location, url);
    if (i >= MAX_REDIRECTS || !redirectPermitido(url, proxima)) return 'redirect recusado';
    url = proxima;
  }
}

/** Cria ou atualiza o lead no NEXUS. Falhar aqui nunca pode custar o cadastro. */
export async function enviarAoNexus(
  slug: SlugLiberacao,
  contato: { nome: string; whatsapp: string; email: string },
  atribuicao: Atribuicao,
): Promise<void> {
  const variavel = VARIAVEL[slug];
  const destino = process.env[variavel]?.trim();
  if (!destino) {
    console.warn(`[nexus] ${variavel} não definida: cadastro não enviado ao CRM.`);
    return;
  }

  const produto = LIBERACOES[slug];
  /* Payload plano: é o formato que o webhook do NEXUS reconhece. Campo que
     ele não conhece vira anotação, com limite de 10. */
  const corpo = JSON.stringify({
    ...contato,
    produto: PRODUTO_NO_NEXUS[slug],
    origem: produto.origem,
    etapa: 'Liberação gratuita',
    page_url: `${SITE_URL}${produto.pagina}`,
    ...atribuicao,
  });

  try {
    const falha = await postar(destino, corpo);
    if (falha) console.error(`[nexus] ${slug}: envio falhou (${falha})`);
  } catch (err) {
    // Só o nome: a mensagem do erro pode trazer a URL do webhook.
    console.error(`[nexus] ${slug}: envio falhou (${err instanceof Error ? err.name : 'erro'})`);
  }
}
