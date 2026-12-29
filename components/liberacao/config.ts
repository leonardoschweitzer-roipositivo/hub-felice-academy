/* ============================================================
   LIBERAÇÃO GRATUITA · Kit Gestão F4 e Zigomático Descomplicado

   Desde 21/12/2026 os dois não são mais vendidos: a página gera o lead e
   a equipe libera o acesso pelo WhatsApp. Este arquivo é a fonte única do
   que pode ser liberado; a rota /api/liberacao/ só aceita estes slugs.
   Nenhum prazo de liberação é prometido na página: não há um confirmado.
   ============================================================ */

/** Âncora do formulário nas duas páginas. */
export const CADASTRO_ANCHOR = '#cadastro';

export const LIBERACOES = {
  kitgestaof4: {
    nome: 'Kit Gestão F4',
    pagina: '/produtos/kitgestaof4/',
    origem: 'Liberação gratuita · Kit Gestão F4',
  },
  'masterclass-zigomatico': {
    nome: 'Masterclass Zigomático Descomplicado',
    pagina: '/produtos/masterclass-zigomatico/',
    origem: 'Liberação gratuita · Masterclass Zigomático',
  },
} as const;

export type SlugLiberacao = keyof typeof LIBERACOES;

export function ehSlugLiberacao(v: unknown): v is SlugLiberacao {
  return typeof v === 'string' && Object.prototype.hasOwnProperty.call(LIBERACOES, v);
}

/* ---------- Atribuição do anúncio, repassada ao CRM ---------- */

export const CHAVES_ATRIBUICAO = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'fbclid',
  'gclid',
] as const;

export type Atribuicao = Partial<Record<(typeof CHAVES_ATRIBUICAO)[number], string>>;

/* ---------- Validação, igual no formulário e na rota ---------- */

export const digitos = (s: string) => s.replace(/\D/g, '');

export const nomeValido = (s: string) => s.trim().length >= 2 && /\p{L}/u.test(s);

/** DDD + número: 10 dígitos (fixo) ou 11 (celular). */
export const telefoneValido = (s: string) => {
  const d = digitos(s);
  return d.length === 10 || d.length === 11;
};

export const emailValido = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.trim());
