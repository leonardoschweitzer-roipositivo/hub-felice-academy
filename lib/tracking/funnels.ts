// Tabela-fonte-da-verdade dos funis (SPEC seção 0).
// Ao criar o link Green de um produto, preencher o `offer` aqui — o webhook
// roteia value/contentName por oferta e o browser por slug.

export type Funnel = {
  /** pasta em /produtos/{slug} */
  slug: string;
  /** código da oferta no Green (payfast.greenn.com.br/.../offer/<offer>). null = link ainda não criado. */
  offer: string | null;
  /** valor da venda em BRL */
  value: number;
  /** content_name do evento Meta */
  contentName: string;
  /** Liberado de graça desde 21/12/2026: o ViewContent vai sem valor. `offer` e
   *  `value` ficam para uma compra antiga da Greenn ainda ser reconhecida. */
  gratuito?: boolean;
};

/** Funis pagos (Green). Chave = slug do produto. */
export const FUNNELS: Record<string, Funnel> = {
  kitgestaof4: {
    slug: 'kitgestaof4',
    offer: 'gBBy3H',
    value: 97.0,
    contentName: 'Kit Sistema de Gestão F4',
    gratuito: true,
  },
  'maestria-zigomatica': {
    slug: 'maestria-zigomatica',
    offer: 'lXSlpd', // R$ 1.599 desde 01/10/2026 (a antiga `1oWoQi` era de R$ 997)
    value: 1599.0,
    contentName: 'Maestria Zigomática',
  },
  'masterclass-zigomatico': {
    slug: 'masterclass-zigomatico',
    offer: 'eKgG4W',
    value: 67.0,
    contentName: 'Masterclass Zigomático',
    gratuito: true,
  },
  /* `gestao-f4` saiu daqui em 11/08/2026 junto com a landing: o "Curso
     Gestão F4" não existe — Gestão F4 é a consultoria de 4 semanas, que
     tem a própria entrada abaixo. A rota redireciona para ela. */
  'vendas-secretaria': {
    slug: 'vendas-secretaria',
    offer: 'PpTfLq',
    value: 597.0,
    // Nome antigo de propósito: renomear partiria o histórico de eventos do
    // Meta. O produto se chama "CRC de Alta Performance" desde 10/08/2026.
    contentName: 'A Secretária que Vende',
  },
  consultoria: {
    slug: 'consultoria',
    offer: null, // não há checkout: a entrada é por aplicação, não por link Green
    // O deck ancora R$ 22 mil em entregáveis e fecha em R$ 6 mil. O preço
    // NÃO aparece na landing (só na conversa de diagnóstico), mas o valor
    // alimenta o ViewContent/SubmitApplication do Meta.
    value: 6000.0,
    contentName: 'Consultoria Gestão F4',
  },
  'recepcao-alta-performance': {
    slug: 'recepcao-alta-performance',
    offer: 'iEtbZU',
    value: 597.0, // mesmo preço do CRC, o produto-par
    contentName: 'Recepção de Alta Performance',
  },
  /* As duas mentorias entram como a Consultoria: sem `offer`, porque a entrada
     é por candidatura, e com R$ 6.000 — o mesmo patamar de alto ticket, definido
     pelo Leo em 13/08/2026. O preço não aparece em nenhuma das duas landings.

     Até aqui elas simplesmente não existiam nesta tabela, e as três chamadas
     resolvem o funil por slug: o ViewContent da landing e o SubmitApplication
     da candidatura iam sem `content_name`, e o Purchase da página de obrigado
     ia sem `value` — receita de alto ticket invisível para o Meta. */
  'mentoria-gestao-f4': {
    slug: 'mentoria-gestao-f4',
    offer: null, // não há checkout: a entrada é por aplicação, não por link Green
    value: 6000.0,
    contentName: 'Mentoria de Gestão F4',
  },
  'mentoria-zigomatico': {
    slug: 'mentoria-zigomatico',
    offer: null, // não há checkout: a entrada é por aplicação, não por link Green
    value: 6000.0,
    contentName: 'Mentoria de Zigomático',
  },
  /* Assinatura anual de todos os cursos, vendida na home (dez/2026).
     ⚠️ `offer` null até a oferta existir na Greenn; `value` = 12x R$ 197,
     valor de EXEMPLO do briefing — trocar junto com components/home/content.ts. */
  'eu-te-ensino': {
    slug: 'eu-te-ensino',
    offer: null,
    value: 2364.0,
    contentName: 'Assinatura Eu Te Ensino',
  },
};

/** Busca por slug do produto (ViewContent / Purchase do browser). */
export function funnelBySlug(slug: string): Funnel | undefined {
  return FUNNELS[slug];
}

/** Busca por código da oferta Green (webhook). */
export function funnelByOffer(offer: string | null | undefined): Funnel | undefined {
  if (!offer) return undefined;
  return Object.values(FUNNELS).find((f) => f.offer === offer);
}
