/* Depoimentos de alunos da Masterclass Zigomático Descomplicado. */
'use client';

import { useRef } from 'react';
import { DEPOIMENTOS } from './content';

export function MasterclassDepoimentos() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: number) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector('.mz-video') as HTMLElement | null;
    const amount = card ? card.offsetWidth + 18 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * amount, behavior: 'smooth' });
  };

  return (
    <section className="sec">
      <div className="wrap">
        <div className="sec-head center reveal">
          <span className="eyebrow" style={{ justifyContent: 'center' }}>
            Depoimentos de alunos
          </span>
          <h2>
            Dentistas que saíram da insegurança para a{' '}
            <span className="gold-grad">sala de cirurgia</span>
          </h2>
        </div>

        <div className="mz-casos mz-depos reveal">
          <button type="button" className="mz-casos-nav mz-casos-prev" onClick={() => scroll(-1)} aria-label="Depoimentos anteriores">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          <div className="mz-casos-track" ref={trackRef}>
            {DEPOIMENTOS.map((d) => {
              const inner = (
                <>
                  {/* Os depoimentos são verticais (9:16): o player fica DENTRO do
                      card, e os slots sem vídeo guardam a mesma proporção para a
                      fileira não ficar desalinhada enquanto os outros não chegam. */}
                  <div className="mz-depo-video">
                    {d.embed ? (
                      <iframe
                        id={d.embedId}
                        src={d.embed}
                        title={`Depoimento de ${d.nome}`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        loading="lazy"
                      />
                    ) : d.thumb ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={d.thumb} alt={`Depoimento de ${d.nome}`} loading="lazy" />
                    ) : (
                      <span className="mz-depo-ph">Depoimento em vídeo em breve</span>
                    )}
                  </div>
                  {d.texto && <p>&quot;{d.texto}&quot;</p>}
                  <div className="who">
                    <b>{d.nome}</b>
                    <small>{d.meta}</small>
                  </div>
                </>
              );
              // Com o player embutido o card não pode ser <a>: o link engoliria o
              // clique do play. Só o card antigo (link externo) vira âncora.
              return d.video && !d.embed ? (
                <a key={d.nome} className="mz-video" href={d.video} target="_blank" rel="noopener noreferrer">
                  {inner}
                </a>
              ) : (
                <div key={d.nome} className="mz-video">
                  {inner}
                </div>
              );
            })}
          </div>

          <button type="button" className="mz-casos-nav mz-casos-next" onClick={() => scroll(1)} aria-label="Próximos depoimentos">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
