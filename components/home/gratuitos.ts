/* ============================================================
   CONTEÚDOS GRATUITOS da home (seção amarela) · reunião de 21/12/2026

   ⚠️ Só usar em componente de servidor: GRATUITOS_ATIVO lê VERCEL_ENV,
   que não existe no navegador. O Catálogo recebe tudo por props.

   Em produção a seção só aparece quando os DOIS links de cadastro
   estiverem preenchidos. No Preview ela aparece sempre, com o botão
   desligado, para aprovação do visual.

   Ao ligar, virar no mesmo dia as páginas do Kit (R$ 97) e da Masterclass
   (R$ 67): gratuito na home e pago na landing gera pedido de reembolso.
   ============================================================ */

import { FILEIRAS, type Fileira } from './content';

export type Gratuito = {
  id: string;
  /** Título do pôster no catálogo (chave para trocar o selo). */
  poster: string;
  nome: string;
  tipo: string;
  texto: string;
  imagem: string;
  cta: string;
  /** Link de cadastro na plataforma. null = ainda não recebido. */
  cadastroUrl: string | null;
};

export const GRATUITOS: Gratuito[] = [
  {
    id: 'kit',
    poster: 'Kit Gestão F4',
    nome: 'Kit Gestão F4',
    tipo: 'Materiais',
    texto: 'Os quatro manuais do método: POP, atendimento da recepção, agendamento da CRC e guia de marketing.',
    imagem: '/images/posters/kit-gestao-f4.jpg',
    cta: 'Liberar o Kit',
    cadastroUrl: null,
  },
  {
    id: 'masterclass',
    poster: 'Zigomático Descomplicado',
    nome: 'Zigomático Descomplicado',
    tipo: 'Masterclass',
    texto: 'Os princípios dos implantes zigomáticos numa aula direta, com casos comentados pelo Dr. Sócrates.',
    imagem: '/images/posters/zigomatico-descomplicado.jpg',
    cta: 'Assistir à masterclass',
    cadastroUrl: null,
  },
];

export const GRATUITOS_ATIVO =
  GRATUITOS.every((g) => g.cadastroUrl) || process.env.VERCEL_ENV !== 'production';

/** Catálogo com o selo "Gratuito" nos dois conteúdos, quando ativos. */
export const FILEIRAS_HOME: Fileira[] = GRATUITOS_ATIVO
  ? FILEIRAS.map((f) => ({
      ...f,
      itens: f.itens.map((p) =>
        GRATUITOS.some((g) => g.poster === p.titulo) ? { ...p, selo: 'gratuito' as const } : p,
      ),
    }))
  : FILEIRAS;

export const FAQ_GRATUITO = {
  q: 'O que é gratuito na Felice Academy?',
  a: 'O Kit Gestão F4 e a masterclass Zigomático Descomplicado. Você faz um cadastro e acessa os dois na plataforma. Os demais cursos fazem parte da assinatura.',
};
