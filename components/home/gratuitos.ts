/* ============================================================
   CONTEÚDOS GRATUITOS da home (seção amarela) · reunião de 21/12/2026

   O botão leva ao cadastro na página do conteúdo; a equipe libera o acesso
   pelo WhatsApp (components/liberacao).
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
  /** Formulário na página do conteúdo. */
  cadastroUrl: string;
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
    cadastroUrl: '/produtos/kitgestaof4/#cadastro',
  },
  {
    id: 'masterclass',
    poster: 'Zigomático Descomplicado',
    nome: 'Zigomático Descomplicado',
    tipo: 'Masterclass',
    texto: 'Os princípios dos implantes zigomáticos numa aula direta, com casos comentados pelo Dr. Sócrates.',
    imagem: '/images/posters/zigomatico-descomplicado.jpg',
    cta: 'Assistir à masterclass',
    cadastroUrl: '/produtos/masterclass-zigomatico/#cadastro',
  },
];

/** Catálogo com o selo "Gratuito" nos dois conteúdos. */
export const FILEIRAS_HOME: Fileira[] = FILEIRAS.map((f) => ({
  ...f,
  itens: f.itens.map((p) =>
    GRATUITOS.some((g) => g.poster === p.titulo) ? { ...p, selo: 'gratuito' as const } : p,
  ),
}));

export const FAQ_GRATUITO = {
  q: 'O que é gratuito na Felice Academy?',
  a: 'O Kit Gestão F4 e a masterclass Zigomático Descomplicado. Você faz um cadastro e a equipe libera o acesso pelo WhatsApp. Os demais cursos fazem parte da assinatura.',
};
