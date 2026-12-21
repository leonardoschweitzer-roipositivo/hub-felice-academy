'use client';

import { useRef, useState } from 'react';
import type { DepoimentoHome, Trilha } from './content';

/* Esteira de depoimentos em vídeo (9:16), com rolagem lateral, setas e
   filtro por trilha.
   O player do Panda só carrega no clique: 12 iframes abertos de uma vez
   derrubariam a velocidade da página. Nenhuma frase é atribuída a quem
   fala — os vídeos vieram sem transcrição. */

const FILTROS: (Trilha | 'Todos')[] = ['Todos', 'Zigomático', 'Equipe', 'Mentoria'];

function comAutoplay(url: string) {
  return url.includes('?') ? `${url}&autoplay=true` : `${url}?autoplay=true`;
}

export function Depoimentos({ itens }: { itens: DepoimentoHome[] }) {
  const [filtro, setFiltro] = useState<(typeof FILTROS)[number]>('Todos');
  const [tocando, setTocando] = useState<string | null>(null);
  const [mexeu, setMexeu] = useState(false);
  const esteira = useRef<HTMLDivElement>(null);
  const rolar = (dir: number) => {
    const el = esteira.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' });
  };

  const visiveis = filtro === 'Todos' ? itens : itens.filter((d) => d.trilha === filtro);
  const contagem = (f: (typeof FILTROS)[number]) =>
    f === 'Todos' ? itens.length : itens.filter((d) => d.trilha === f).length;

  return (
    <>
      <div className="hm-chips reveal" role="group" aria-label="Filtrar depoimentos por trilha">
        {FILTROS.filter((f) => contagem(f) > 0).map((f) => (
          <button
            key={f}
            type="button"
            className={`hm-chip${filtro === f ? ' is-ativo' : ''}`}
            aria-pressed={filtro === f}
            onClick={() => {
              setMexeu(true);
              setFiltro(f);
              esteira.current?.scrollTo({ left: 0 });
            }}
          >
            {f}
            <span>{contagem(f)}</span>
          </button>
        ))}
      </div>

      <div className="hm-depos-esteira">
      <div className="hm-fileira-nav hm-depos-nav">
        <button type="button" onClick={() => rolar(-1)} aria-label="Depoimentos anteriores">
          ‹
        </button>
        <button type="button" onClick={() => rolar(1)} aria-label="Próximos depoimentos">
          ›
        </button>
      </div>
      <div className="hm-depos" ref={esteira} role="region" aria-label="Depoimentos em vídeo" tabIndex={0}>
        {visiveis.map((d, i) => (
          <figure key={d.id} className={`hm-depo ${mexeu ? 'reveal in' : `reveal d${(i % 4) + 1}`}`}>
            <div className="hm-depo-video">
              {tocando === d.id ? (
                <iframe
                  src={comAutoplay(d.embed)}
                  title={d.nome ? `Depoimento de ${d.nome}` : `Depoimento de aluno · ${d.curso}`}
                  allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  className="hm-depo-capa"
                  data-glow=""
                  onClick={() => setTocando(d.id)}
                  aria-label={d.nome ? `Assistir ao depoimento de ${d.nome}` : `Assistir ao depoimento · ${d.curso}`}
                >
                  <span className="hm-depo-play" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                  <span className="hm-depo-curso">{d.curso}</span>
                </button>
              )}
            </div>
            <figcaption>
              {d.nome ? (
                <>
                  <b>{d.nome}</b>
                  <span>{d.meta}</span>
                </>
              ) : (
                <>
                  <b>Aluno da Felice Academy</b>
                  <span>{d.curso}</span>
                </>
              )}
            </figcaption>
          </figure>
        ))}
      </div>
      </div>
    </>
  );
}
