import Image from 'next/image';
import { AssinarLink } from './AssinarLink';
import { HERO, POSTERS } from './content';

/* HERO · "letreiro de streaming"
   Ao fundo, um mural dos pôsteres dos cursos em perspectiva, com as colunas
   subindo e descendo em sentidos opostos. À frente, o título entra palavra
   por palavra e a virada em ouro recebe um feixe de luz.

   Tudo é CSS: o título e o botão aparecem sem JavaScript (a animação de
   entrada é curta e roda no primeiro paint). Com "reduzir movimento", o
   felice.css desliga as animações e o mural fica parado. */

/** Distribui os pôsteres em 4 colunas, girando a ordem para as colunas não
 *  ficarem iguais lado a lado. */
/* Ambientes gerados no Higgsfield (sem pessoas reais nem texto), só para
   dar variedade ao mural. Prompts e modelos: public/images/posters/README.md. */
const AMBIENTES = [
  { imagem: '/images/posters/ambiente-consultorio.jpg' },
  { imagem: '/images/posters/ambiente-recepcao.jpg' },
  { imagem: '/images/posters/ambiente-laboratorio.jpg' },
];

const MURAL: { imagem: string; pos?: string }[] = [
  ...POSTERS.slice(0, 3),
  AMBIENTES[0],
  ...POSTERS.slice(3, 6),
  AMBIENTES[1],
  ...POSTERS.slice(6),
  AMBIENTES[2],
];

const COLUNAS = [0, 3, 6, 9].map((desloc) =>
  MURAL.map((_, i) => MURAL[(i + desloc) % MURAL.length]).slice(0, 5),
);

export function Hero() {
  const palavras = [...HERO.titulo.map((t) => ({ t, ouro: false })), ...HERO.tituloOuro.map((t) => ({ t, ouro: true }))];

  return (
    <section className="hm-hero" id="topo">
      <div className="hm-mural" aria-hidden="true">
        <div className="hm-mural-plano">
          {COLUNAS.map((col, c) => (
            <div key={c} className={`hm-mural-col hm-mural-col--${c % 2 ? 'desce' : 'sobe'}`}>
              {/* A coluna é repetida 2x para o laço do translate não ter emenda. */}
              {[0, 1].map((rep) => (
                <div key={rep} className="hm-mural-trilho">
                  {col.map((p, i) => (
                    <div key={`${rep}-${i}`} className="hm-mural-poster">
                      <Image
                        src={p.imagem}
                        alt=""
                        width={240}
                        height={360}
                        sizes="(max-width: 760px) 34vw, 240px"
                        style={p.pos ? { objectPosition: p.pos } : undefined}
                        loading={c < 2 && rep === 0 && i < 2 ? 'eager' : 'lazy'}
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="hm-hero-veu" aria-hidden="true" />
      <div className="hm-particulas" aria-hidden="true">
        {Array.from({ length: 14 }).map((_, i) => (
          <span key={i} style={{ '--i': i } as React.CSSProperties} />
        ))}
      </div>

      <div className="wrap hm-hero-inner">
        <span className="hm-hero-eyebrow">
          <span className="hm-dot" aria-hidden="true" />
          {HERO.eyebrow}
        </span>

        <h1 className="hm-titulo">
          {palavras.map((p, i) => (
            <span
              key={i}
              className={`hm-w${p.ouro ? ' hm-w--ouro' : ''}`}
              style={{ '--i': i } as React.CSSProperties}
            >
              {p.t}{' '}
            </span>
          ))}
        </h1>

        <p className="lead hm-hero-lead">{HERO.lead}</p>

        <div className="hm-hero-cta">
          <AssinarLink magnet className="btn btn-primary btn-lg hm-btn-magnet">
            {HERO.ctaPrimario} <span className="arrow">→</span>
          </AssinarLink>
          <a href="#cursos" className="btn btn-ghost btn-lg">
            {HERO.ctaSecundario}
          </a>
        </div>

        <ul className="hm-hero-trust">
          {HERO.trust.map((t) => (
            <li key={t}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                <path d="M20 6 9 17l-5-5" />
              </svg>
              {t}
            </li>
          ))}
        </ul>
      </div>

      <a href="#cursos" className="hm-rolar" aria-label="Rolar até os cursos">
        <span />
      </a>
    </section>
  );
}
