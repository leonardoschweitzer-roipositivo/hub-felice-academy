/* ============================================================
   NOVA HOME · Felice Academy — venda por ASSINATURA
   Fonte única da copy, dos planos, do catálogo e dos depoimentos
   da home (/). Plano aprovado pelo Leo em 20/12/2026.

   Posicionamento: a home deixa de ser vitrine de produtos avulsos e
   vende UM acesso a tudo, em dois níveis:
   - Eu Te Ensino  → assinatura anual de todos os cursos (checkout)
   - Eu Te Oriento → mentoria, em duas trilhas (candidatura, sem preço)
   O Felice CRM (white-label do NEXUS ROI) entra no Eu Te Oriento. No Eu Te
   Ensino ele NÃO está nos 12x: é contratado à parte (reunião de 21/12/2026).
   O preço com CRM ainda não foi definido — não publicar número.

   ⚠️ CONFIRMAR antes do merge (estão no PR):
   - ASSINATURA.parcela: 12x R$ 197 veio como EXEMPLO no briefing.
   - ASSINATURA.checkoutUrl: ainda não existe oferta na Greenn. Enquanto
     for null, o botão "Quero assinar" abre o WhatsApp com a mensagem
     pronta (nunca um link morto).
   - Quantos acessos de equipe a assinatura inclui (FAQ fala só em
     "fale com a equipe" até a decisão).
   - Nome e cidade dos 6 depoimentos que vieram só com o vídeo.
   ============================================================ */

import { whatsappUrl } from '@/lib/whatsapp/contato';
import { DEPOIMENTOS as DEP_MASTERCLASS } from '@/components/masterclass-zigomatico/content';
import { DEPOIMENTOS as DEP_MAESTRIA } from '@/components/maestria/content';
import { DEPOIMENTOS as DEP_CRC } from '@/components/vendas-secretaria/content';
import { DEPOIMENTOS as DEP_RECEPCAO } from '@/components/recepcao-alta-performance/content';
import { DEPOIMENTOS as DEP_MENTORIA_GESTAO } from '@/components/mentoria-gestao/content';

/* ---------- Assinatura (Eu Te Ensino) ---------- */
export const ASSINATURA = {
  nome: 'Eu Te Ensino',
  /** ⚠️ Valor de exemplo do briefing — confirmar antes do merge. */
  parcela: { vezes: '12x', valor: 'R$ 197' },
  /** Soma das 12 parcelas. Recalcular junto com a parcela. */
  totalAno: 'R$ 2.364',
  /** Link da oferta na Greenn. null = ainda não criada. */
  checkoutUrl: null as string | null,
};

export const ASSINAR_URL =
  ASSINATURA.checkoutUrl ??
  whatsappUrl('Olá! Quero assinar o Eu Te Ensino da Felice Academy (todos os cursos). Como faço?');


export const MENTORIA_GESTAO_URL = '/produtos/mentoria-gestao-f4/aplicacao';
export const MENTORIA_ZIGOMATICO_URL = '/produtos/mentoria-zigomatico/aplicacao';

/* ---------- Hero ---------- */
export const HERO = {
  eyebrow: 'Assinatura Felice Academy',
  /** Palavras do título, animadas uma a uma. A última parte é a virada em ouro. */
  titulo: ['Toda', 'a', 'Felice', 'Academy'],
  tituloOuro: ['em', 'uma', 'assinatura.'],
  lead:
    'Os cursos do Dr. Sócrates, da cirurgia zigomática ao treinamento da sua CRC e da sua recepção, com os manuais para pôr o método na rotina da clínica. Um acesso, o ano inteiro.',
  ctaPrimario: 'Quero assinar',
  ctaSecundario: 'Ver os cursos',
  trust: ['Todos os cursos inclusos', 'Suporte por WhatsApp', 'Garantia de 7 dias'],
};

/* ---------- Catálogo (pôsteres verticais) ---------- */
export type Poster = {
  num: string;
  titulo: string;
  categoria: string;
  /** Imagem vertical (2:3). */
  imagem: string;
  /** Enquadramento quando a imagem não é vertical. */
  pos?: string;
  resumo: string;
  meta: string[];
  destaques: string[];
  href: string;
  selo: 'assinatura' | 'candidatura' | 'gratuito';
  /** Linha sob os botões da ficha. Sem ela, vale o texto padrão do selo. */
  nota?: string;
};

export type Fileira = { id: string; titulo: string; sub: string; itens: Poster[] };

export const FILEIRAS: Fileira[] = [
  {
    id: 'clinica',
    titulo: 'Clínica · Implantes zigomáticos',
    sub: 'Da primeira aula ao caso complexo',
    itens: [
      {
        num: '01',
        titulo: 'Zigomático Descomplicado',
        categoria: 'Masterclass',
        imagem: '/images/posters/zigomatico-descomplicado.jpg',
        resumo:
          'Os princípios dos implantes zigomáticos numa aula direta, para indicar e planejar os casos de maxila atrófica severa em vez de encaminhar.',
        meta: ['Masterclass', 'Casos comentados'],
        destaques: [
          'Planejamento e protocolos passo a passo',
          'Casos reais comentados pelo Dr. Sócrates',
          'Aulas bônus de precificação e primeira consulta',
        ],
        href: '/produtos/masterclass-zigomatico',
        selo: 'assinatura',
      },
      {
        num: '02',
        titulo: 'Maestria Zigomática',
        categoria: 'Curso',
        imagem: '/images/posters/maestria-zigomatica.jpg',
        resumo:
          'Formação completa em implantes zigomáticos, do diagnóstico ao hands-on, com base científica e prática cirúrgica guiada.',
        meta: ['4 módulos', '+20 aulas', 'Hands-on'],
        destaques: [
          'Do planejamento à instalação do implante',
          'Anatomia, técnica e manejo de complicações',
          'Reabilitação da maxila atrófica',
        ],
        href: '/produtos/maestria-zigomatica',
        selo: 'assinatura',
      },
    ],
  },
  {
    id: 'negocio',
    titulo: 'Negócio · Equipe e gestão',
    sub: 'O treinamento que você entrega à sua equipe',
    itens: [
      {
        num: '03',
        titulo: 'CRC de Alta Performance',
        categoria: 'Curso · Equipe',
        imagem: '/images/posters/crc-alta-performance.jpg',
        pos: '72% 50%',
        resumo:
          'O treinamento comercial da sua CRC: do primeiro "oi" no WhatsApp ao orçamento fechado e ao follow-up.',
        meta: ['4 módulos', '20 aulas'],
        destaques: [
          'Sondagem e qualificação do contato',
          'Agendamento, fechamento e objeções',
          'Scripts e planilhas prontos',
        ],
        href: '/produtos/vendas-secretaria',
        selo: 'assinatura',
      },
      {
        num: '04',
        titulo: 'Recepção de Alta Performance',
        categoria: 'Curso · Equipe',
        imagem: '/images/posters/recepcao-alta-performance.jpg',
        resumo:
          'A linha de frente presencial: receber, acolher e conduzir o paciente da porta até a cadeira, com o método de atendimento Disney.',
        meta: ['4 módulos', '20 aulas'],
        destaques: [
          'Método Disney aplicado à recepção',
          'Rotina, agenda e queda das faltas',
          'Comunicação e paciente que volta',
        ],
        href: '/produtos/recepcao-alta-performance',
        selo: 'assinatura',
      },
      {
        num: '05',
        titulo: 'Kit Gestão F4',
        categoria: 'Materiais',
        imagem: '/images/posters/kit-gestao-f4.jpg',
        resumo:
          'Os quatro manuais do método F4: POP, atendimento da recepção, agendamento da CRC e guia de marketing.',
        meta: ['4 manuais', 'Interativo'],
        destaques: [
          'POP por cargo da clínica',
          'Scripts de recepção e de agendamento',
          'Calendário de marketing para Instagram',
        ],
        href: '/produtos/kitgestaof4',
        selo: 'assinatura',
      },
    ],
  },
  {
    id: 'mentorias',
    titulo: 'Com o Dr. Sócrates ao lado',
    sub: 'Acompanhamento de perto, por candidatura',
    itens: [
      {
        num: '06',
        titulo: 'Mentoria de Gestão F4',
        categoria: 'Eu Te Oriento',
        imagem: '/images/posters/mentoria-gestao-f4.jpg',
        resumo:
          'Os 4 pilares da clínica (Atendimento, Comercial, Marketing e Gestão) estruturados com encontros ao vivo e acompanhamento do Dr. Sócrates.',
        meta: ['Encontros ao vivo', 'Equipe treinada'],
        destaques: [
          'Todos os cursos e o Felice CRM inclusos',
          'Encontros ao vivo individuais e em grupo',
          'Treinamento da sua equipe nos 4 pilares',
        ],
        href: '/produtos/mentoria-gestao-f4',
        selo: 'candidatura',
      },
      {
        num: '07',
        titulo: 'Mentoria de Zigomático',
        categoria: 'Eu Te Oriento',
        imagem: '/images/posters/mentoria-zigomatico.jpg',
        resumo:
          'Prática real: encontro presencial e acompanhamento cirúrgico operando junto com o Dr. Sócrates.',
        meta: ['Presencial', 'Cirurgia acompanhada'],
        destaques: [
          'Todos os cursos e o Felice CRM inclusos',
          'Encontro presencial de teoria e prática',
          'Acompanhamento cirúrgico com o Dr. Sócrates',
        ],
        href: '/produtos/mentoria-zigomatico',
        selo: 'candidatura',
      },
      {
        num: '08',
        titulo: 'Consultoria Gestão F4',
        categoria: 'Consultoria',
        imagem: '/images/posters/consultoria-gestao-f4.jpg',
        resumo:
          'Quatro semanas de auditoria nos 4 pilares da clínica, com plano de ação e planejamento estratégico de 12 meses.',
        meta: ['4 semanas', '16 entregáveis'],
        destaques: [
          'Auditoria de gestão, atendimento, comercial e marketing',
          'Pacote de implementações para a equipe',
          'Planejamento estratégico de 12 meses',
        ],
        href: '/produtos/consultoria',
        selo: 'candidatura',
        nota: 'Entrada por candidatura. A consultoria é contratada à parte dos planos.',
      },
    ],
  },
];

/** Todos os pôsteres, na ordem — o mural da hero usa esta lista. */
export const POSTERS: Poster[] = FILEIRAS.flatMap((f) => f.itens);

/* ---------- Faixa de prova (só números verificáveis) ---------- */
export const PROVA: { num: string; label: string }[] = [
  { num: '5', label: 'Cursos e materiais na assinatura' },
  { num: '2', label: 'Trilhas de mentoria' },
  { num: '4', label: 'Pilares do método F4' },
  { num: '7 dias', label: 'De garantia' },
];

/** Mesma faixa, com a seção gratuita no ar. */
export const PROVA_COM_GRATUITOS: { num: string; label: string }[] = [
  { num: '4', label: 'Cursos na assinatura' },
  { num: '2', label: 'Conteúdos gratuitos' },
  { num: '2', label: 'Trilhas de mentoria' },
  { num: '7 dias', label: 'De garantia' },
];

/* ---------- Aprenda · Aplique · Seja orientado ---------- */
export const VERBOS = [
  {
    verbo: 'Aprenda',
    titulo: 'Todos os cursos, num acesso só',
    texto: 'Da cirurgia zigomática ao treinamento comercial da CRC e da recepção.',
    imagem: '/images/aprender-planejamento-digital.jpg',
    itens: ['Zigomático Descomplicado e Maestria Zigomática', 'CRC e Recepção de Alta Performance', 'Kit Gestão F4'],
  },
  {
    verbo: 'Aplique',
    titulo: 'O método na rotina da clínica',
    texto: 'Os manuais do F4 para a equipe executar o que aprendeu. E o Felice CRM, para quem quer a operação num sistema.',
    imagem: '/images/card-gestao-f4.jpg',
    itens: ['POPs, scripts e calendário de marketing', 'Rotina de recepção e de agendamento', 'Felice CRM incluso nas mentorias'],
  },
  {
    verbo: 'Seja orientado',
    titulo: 'O Dr. Sócrates ao seu lado',
    texto: 'Nas mentorias, acompanhamento de perto na gestão ou no centro cirúrgico.',
    imagem: '/images/presencial-centro-cirurgico.jpg',
    itens: ['Encontros ao vivo e treinamento da equipe', 'Encontro presencial e cirurgia acompanhada', 'Suporte próximo da equipe Felice'],
  },
];

/* ---------- Felice CRM ---------- */
export const CRM = {
  eyebrow: 'Incluso nas mentorias',
  titulo: 'O Felice CRM organiza a clínica.',
  tituloOuro: 'Do curso para a rotina.',
  lead:
    'Pacientes, agenda, funil de vendas e indicadores da clínica em um só lugar, para a sua equipe aplicar no dia a dia o que aprendeu nos cursos.',
  recursos: [
    { t: 'Agenda e pacientes', d: 'A agenda da clínica e o cadastro de cada paciente juntos.' },
    { t: 'Funil de vendas', d: 'Cada orçamento numa etapa, do primeiro contato ao fechamento.' },
    { t: 'Follow-up e confirmações', d: 'Lembretes para a equipe retomar contato e confirmar consulta.' },
    { t: 'Indicadores', d: 'Faturamento e números da clínica para decidir com dado.' },
  ],
  suporte: 'O Felice CRM está incluso nas mentorias Eu Te Oriento. No Eu Te Ensino, você escolhe: só os cursos ou os cursos com o CRM.',
};

/* ---------- Para a sua equipe ---------- */
export const EQUIPE = {
  eyebrow: 'Para a sua equipe',
  titulo: 'Quem fala com o paciente',
  tituloOuro: 'treina com o mesmo método.',
  lead:
    'A CRC e a recepção são onde o orçamento se ganha ou se perde. A assinatura traz os dois treinamentos prontos para você entregar à equipe.',
  cards: [
    {
      t: 'CRC de Alta Performance',
      d: 'Telefone e WhatsApp: sondagem, agendamento, fechamento e follow-up.',
      imagem: '/images/crc-modulo-agendamento.jpg',
    },
    {
      t: 'Recepção de Alta Performance',
      d: 'Presencial: acolhimento, rotina impecável e paciente que volta.',
      imagem: '/images/rap-modulo-acolhimento.jpg',
    },
  ],
};

/* ---------- Planos ----------
   Dois pacotes, cada um com duas opções (reunião de 21/12/2026). */
export type Opcao = {
  id: string;
  nome: string;
  para: string;
  destaque?: boolean;
  /** Texto no lugar do preço. Sem ele, vale ASSINATURA.parcela. */
  preco?: { titulo: string; nota: string };
  itens: { t: string; ok: boolean }[];
  acao: 'assinar' | 'contato' | 'candidatura';
  cta: string;
  href: string;
  nota: string;
};
export type Pacote = { id: string; nome: string; titulo: string; texto: string; opcoes: Opcao[] };

export const PACOTES: Pacote[] = [
  {
    id: 'ensino',
    nome: 'Eu Te Ensino',
    titulo: 'Estude e treine a equipe no seu ritmo.',
    texto: 'Todos os cursos num acesso só, com suporte por WhatsApp. Você escolhe se quer o Felice CRM junto.',
    opcoes: [
      {
        id: 'ensino',
        nome: 'Só os cursos',
        para: 'Para estudar e treinar a equipe.',
        destaque: true,
        itens: [
          { t: 'Todos os cursos da Felice Academy', ok: true },
          { t: 'Kit Gestão F4', ok: true },
          { t: 'Suporte por WhatsApp', ok: true },
          { t: 'Felice CRM', ok: false },
        ],
        acao: 'assinar',
        cta: 'Quero assinar',
        href: ASSINAR_URL,
        nota: 'Plano de 12 meses no cartão. Garantia de 7 dias.',
      },
      {
        id: 'ensino-crm',
        nome: 'Cursos + Felice CRM',
        para: 'Para treinar a equipe e organizar a rotina da clínica.',
        /* ⚠️ Preço com CRM ainda não definido pelo Leo: não publicar número. */
        preco: { titulo: 'Consulte', nota: 'condições com a equipe, pelo WhatsApp' },
        itens: [
          { t: 'Todos os cursos da Felice Academy', ok: true },
          { t: 'Kit Gestão F4', ok: true },
          { t: 'Suporte por WhatsApp', ok: true },
          { t: 'Felice CRM para a sua clínica', ok: true },
        ],
        acao: 'contato',
        cta: 'Quero com o CRM',
        href: whatsappUrl('Olá! Quero saber as condições do Eu Te Ensino com o Felice CRM.'),
        nota: 'A nossa equipe explica como funciona antes de você contratar.',
      },
    ],
  },
  {
    id: 'oriento',
    nome: 'Eu Te Oriento',
    titulo: 'Tenha o Dr. Sócrates ao seu lado.',
    texto: 'Duas mentorias com tudo do Eu Te Ensino, o Felice CRM e o acompanhamento de perto. Entrada por candidatura.',
    opcoes: [
      {
        id: 'oriento-gestao',
        nome: 'Gestão F4',
        para: 'Para estruturar os 4 pilares da clínica.',
        preco: { titulo: 'Mentoria', nota: 'valores na conversa com a equipe' },
        itens: [
          { t: 'Todos os cursos e o Felice CRM', ok: true },
          { t: 'Encontros ao vivo individuais e em grupo', ok: true },
          { t: 'Treinamento da equipe nos 4 pilares', ok: true },
          { t: 'Suporte próximo da equipe Felice', ok: true },
        ],
        acao: 'candidatura',
        cta: 'Quero me candidatar',
        href: MENTORIA_GESTAO_URL,
        nota: 'Conversa com a equipe antes de entrar.',
      },
      {
        id: 'oriento-zigomatico',
        nome: 'Zigomático',
        para: 'Para operar zigomático com prática real.',
        preco: { titulo: 'Mentoria', nota: 'valores na conversa com a equipe' },
        itens: [
          { t: 'Todos os cursos e o Felice CRM', ok: true },
          { t: 'Encontro presencial de teoria e prática', ok: true },
          { t: 'Acompanhamento cirúrgico com o Dr. Sócrates', ok: true },
          { t: 'Encontros ao vivo e suporte próximo', ok: true },
        ],
        acao: 'candidatura',
        cta: 'Quero me candidatar',
        href: MENTORIA_ZIGOMATICO_URL,
        nota: 'Conversa com a equipe antes de entrar.',
      },
    ],
  },
];

/** Tabela comparativa (linha × 4 opções). */
export const COMPARATIVO: { item: string; v: [string, string, string, string] }[] = [
  { item: 'Todos os cursos', v: ['sim', 'sim', 'sim', 'sim'] },
  { item: 'Kit Gestão F4', v: ['sim', 'sim', 'sim', 'sim'] },
  { item: 'Felice CRM', v: ['não', 'sim', 'sim', 'sim'] },
  { item: 'Suporte', v: ['WhatsApp', 'WhatsApp', 'Próximo', 'Próximo'] },
  { item: 'Encontros ao vivo', v: ['não', 'não', 'sim', 'sim'] },
  { item: 'Treinamento da equipe nos 4 pilares', v: ['Pelos cursos', 'Pelos cursos', 'Com mentoria', 'Pelos cursos'] },
  { item: 'Encontro presencial e cirurgia acompanhada', v: ['não', 'não', 'não', 'sim'] },
  { item: 'Entrada', v: ['Assinatura', 'Consulta', 'Candidatura', 'Candidatura'] },
];

/* ---------- Agentes com Claude ----------
   ⚠️ Escopo e preço ainda não definidos: só "consulte", sem prometer
   agente dentro do CRM. */
export const AGENTES = {
  eyebrow: 'Implementação sob consulta',
  titulo: 'Agentes de IA',
  tituloOuro: 'na rotina da sua clínica.',
  texto:
    'A nossa equipe implementa agentes com Claude para apoiar tarefas da clínica. Conte como funciona a sua rotina e veja o que faz sentido.',
  cta: 'Consultar a equipe',
  href: whatsappUrl('Olá! Quero saber sobre a implementação de agentes com Claude na minha clínica.'),
};

/* ---------- Mentorias em destaque ---------- */
export const MENTORIAS = [
  {
    trilha: 'Gestão F4',
    titulo: 'Tire a clínica das suas costas',
    texto:
      'Atendimento, Comercial, Marketing e Gestão estruturados com encontros ao vivo, treinamento da equipe e o acompanhamento do Dr. Sócrates.',
    imagem: '/images/card-mentoria.jpg',
    href: '/produtos/mentoria-gestao-f4',
    candidatura: MENTORIA_GESTAO_URL,
  },
  {
    trilha: 'Zigomático',
    titulo: 'Saia do vídeo solto. Opere com prática real.',
    texto:
      'Encontro presencial de teoria e prática e acompanhamento cirúrgico operando junto com o Dr. Sócrates.',
    imagem: '/images/presencial-laboratorio.jpg',
    href: '/produtos/mentoria-zigomatico',
    candidatura: MENTORIA_ZIGOMATICO_URL,
  },
];

/* ---------- Depoimentos (todos os vídeos reais das landings) ----------
   Mesma regra das landings: o card mostra só o que veio. Sem nome →
   sem assinatura inventada. Sem fala transcrita → sem frase. */
export type Trilha = 'Zigomático' | 'Equipe' | 'Mentoria';
export type DepoimentoHome = {
  id: string;
  embed: string;
  nome?: string;
  meta?: string;
  curso: string;
  trilha: Trilha;
};

type Bruto = { nome?: string; meta?: string; embed?: string; embedId?: string };

function mapear(lista: Bruto[], curso: string, trilha: Trilha): DepoimentoHome[] {
  return lista
    .filter((d): d is Bruto & { embed: string } => Boolean(d.embed))
    .map((d) => ({
      id: d.embedId ?? d.embed,
      embed: d.embed,
      nome: d.nome,
      meta: d.meta,
      curso,
      trilha,
    }));
}

export const DEPOIMENTOS: DepoimentoHome[] = [
  ...mapear(DEP_MASTERCLASS, 'Zigomático Descomplicado', 'Zigomático'),
  ...mapear(DEP_MAESTRIA, 'Maestria Zigomática', 'Zigomático'),
  ...mapear(DEP_CRC, 'CRC de Alta Performance', 'Equipe'),
  ...mapear(DEP_RECEPCAO, 'Recepção de Alta Performance', 'Equipe'),
  ...mapear(DEP_MENTORIA_GESTAO, 'Mentoria de Gestão F4', 'Mentoria'),
];

/* ---------- Dr. Sócrates ---------- */
export const CREDS = [
  'Cirurgião-dentista graduado pela UFPB (2007)',
  'Especialista em Cirurgia e Traumatologia Bucomaxilofacial pela UEPB',
  'Especialista em Periodontia pela FACOP/Bauru',
  'Especialista em Harmonização Orofacial pela FACOP',
  'Mestre em Implantodontia pela SLM/SP',
  'Mestre em Periodontia pela SLM/SP',
  'Diretor-Clínico da Felice Odontologia',
];

/** Único número de resultado liberado (rules.md, regra 25): é da Clínica
 *  Felice, a clínica do Dr. Sócrates — nunca de alunos. */
export const CLINICA_FELICE = {
  fonte: 'Clínica Felice, a clínica do Dr. Sócrates · janeiro de 2026',
  numeros: [
    { num: '203', label: 'Orçamentos apresentados' },
    { num: '155', label: 'Orçamentos aprovados' },
    { num: '76,35%', label: 'De conversão' },
  ],
};

/* ---------- FAQ ---------- */
export const FAQ: { q: string; a: string }[] = [
  {
    q: 'O que a assinatura Eu Te Ensino inclui?',
    a: 'Todos os cursos da Felice Academy (Zigomático Descomplicado, Maestria Zigomática, CRC de Alta Performance e Recepção de Alta Performance), o Kit Gestão F4 e suporte por WhatsApp. O Felice CRM é opcional.',
  },
  {
    q: 'Como funciona o pagamento?',
    a: 'É um plano de 12 meses, que você paga em 12 parcelas no cartão. Antes de assinar, a nossa equipe confirma as condições pelo WhatsApp.',
  },
  {
    q: 'E se eu não gostar?',
    a: 'Você tem 7 dias de garantia. Se não for para você, devolvemos o valor pago.',
  },
  {
    q: 'Qual a diferença entre Eu Te Ensino e Eu Te Oriento?',
    a: 'O Eu Te Ensino é para estudar e treinar a equipe no seu ritmo, com suporte por WhatsApp. O Eu Te Oriento é a mentoria: tudo do Eu Te Ensino, mais o Felice CRM e o acompanhamento do Dr. Sócrates na trilha de Gestão F4 ou de Zigomático.',
  },
  {
    q: 'Por que a mentoria é por candidatura?',
    a: 'As turmas são pequenas e o acompanhamento é de perto. Você responde a um questionário curto e a nossa equipe entra em contato para entender o momento da sua clínica.',
  },
  {
    q: 'Minha equipe pode assistir aos cursos?',
    a: 'Sim, os cursos de CRC e de Recepção foram feitos para a equipe. Fale com a nossa equipe para montar o acesso da sua clínica.',
  },
  {
    q: 'O Felice CRM está incluso?',
    a: 'Nas mentorias Eu Te Oriento, sim. No Eu Te Ensino, você escolhe: só os cursos ou os cursos com o CRM. As condições com o CRM, a nossa equipe passa pelo WhatsApp.',
  },
  {
    q: 'Já comprei um curso avulso. E agora?',
    a: 'O seu acesso continua valendo. Se quiser migrar para a assinatura, chame a nossa equipe no WhatsApp.',
  },
];
