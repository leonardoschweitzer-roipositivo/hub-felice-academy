'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Fileira, Poster } from './content';
import { AssinarLink } from './AssinarLink';

/* CATÁLOGO · fileiras de pôsteres verticais (2:3), estilo streaming.
   - Computador: o pôster cresce e inclina no hover e mostra um painel com
     os destaques; o clique abre a ficha completa.
   - Celular: a fileira desliza com encaixe card a card; o toque abre a
     ficha como folha que sobe da base. */

function Fileira({ fileira, onAbrir }: { fileira: Fileira; onAbrir: (p: Poster) => void }) {
  const trilho = useRef<HTMLDivElement>(null);
  const rolar = (dir: number) => {
    const el = trilho.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' });
  };

  return (
    <div className="hm-fileira reveal">
      <div className="hm-fileira-head">
        <div>
          <h3>{fileira.titulo}</h3>
          <p>{fileira.sub}</p>
        </div>
        <div className="hm-fileira-nav">
          <button type="button" onClick={() => rolar(-1)} aria-label={`Voltar em ${fileira.titulo}`}>
            ‹
          </button>
          <button type="button" onClick={() => rolar(1)} aria-label={`Avançar em ${fileira.titulo}`}>
            ›
          </button>
        </div>
      </div>

      <div className="hm-trilho" ref={trilho}>
        {fileira.itens.map((p) => (
          <div className="hm-poster-slot" key={p.titulo}>
            <span className="hm-poster-num" aria-hidden="true">
              {Number(p.num)}
            </span>
            <button
              type="button"
              className="hm-poster"
              data-tilt=""
              onClick={() => onAbrir(p)}
              aria-label={`${p.titulo}: ver detalhes`}
            >
              <Image
                src={p.imagem}
                alt=""
                fill
                sizes="(max-width: 760px) 62vw, 260px"
                style={p.pos ? { objectPosition: p.pos } : undefined}
              />
              <span className="hm-poster-veu" />
              <span className={`hm-selo hm-selo--${p.selo}`}>
                {p.selo === 'gratuito' ? 'Gratuito' : p.selo === 'assinatura' ? 'Na assinatura' : 'Por candidatura'}
              </span>
              <span className="hm-poster-txt">
                <small>{p.categoria}</small>
                <strong>{p.titulo}</strong>
                <span className="hm-poster-meta">{p.meta.join(' · ')}</span>
              </span>
              <span className="hm-poster-hover" aria-hidden="true">
                <ul>
                  {p.destaques.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
                <span className="hm-poster-mais">Ver detalhes +</span>
              </span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Catalogo({ fileiras }: { fileiras: Fileira[] }) {
  const [aberto, setAberto] = useState<Poster | null>(null);
  const fechar = useCallback(() => setAberto(null), []);
  const fecharRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!aberto) return;
    const anterior = document.activeElement as HTMLElement | null;
    document.documentElement.classList.add('hm-sem-rolagem');
    fecharRef.current?.focus();
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && fechar();
    window.addEventListener('keydown', esc);
    return () => {
      document.documentElement.classList.remove('hm-sem-rolagem');
      window.removeEventListener('keydown', esc);
      anterior?.focus?.();
    };
  }, [aberto, fechar]);

  return (
    <>
      {fileiras.map((f) => (
        <Fileira key={f.id} fileira={f} onAbrir={setAberto} />
      ))}

      {aberto && (
        <div className="hm-ficha-fundo" onClick={fechar}>
          <div
            className="hm-ficha"
            role="dialog"
            aria-modal="true"
            aria-labelledby="hm-ficha-titulo"
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" className="hm-ficha-fechar" onClick={fechar} ref={fecharRef} aria-label="Fechar">
              ×
            </button>
            <div className="hm-ficha-img">
              <Image
                src={aberto.imagem}
                alt=""
                fill
                sizes="(max-width: 760px) 100vw, 320px"
                style={aberto.pos ? { objectPosition: aberto.pos } : undefined}
              />
            </div>
            <div className="hm-ficha-corpo">
              <span className="eyebrow">{aberto.categoria}</span>
              <h3 id="hm-ficha-titulo">{aberto.titulo}</h3>
              <p className="hm-ficha-meta">{aberto.meta.join(' · ')}</p>
              <p>{aberto.resumo}</p>
              <ul>
                {aberto.destaques.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <div className="hm-ficha-cta">
                {aberto.selo === 'gratuito' ? (
                  <a href="#gratuitos" className="btn btn-primary" onClick={fechar}>
                    Acessar de graça <span className="arrow">→</span>
                  </a>
                ) : aberto.selo === 'assinatura' ? (
                  <AssinarLink className="btn btn-primary">
                    Quero assinar <span className="arrow">→</span>
                  </AssinarLink>
                ) : (
                  <Link href={aberto.href} className="btn btn-primary">
                    Conhecer e me candidatar <span className="arrow">→</span>
                  </Link>
                )}
                {aberto.selo !== 'gratuito' && (
                  <Link href={aberto.href} className="btn btn-ghost">
                    {aberto.selo === 'assinatura' ? 'Ver a página do curso' : 'Ver a página'}
                  </Link>
                )}
              </div>
              <p className="hm-ficha-nota">
                {aberto.nota ??
                  (aberto.selo === 'gratuito'
                    ? 'Gratuito: a equipe libera o acesso pelo WhatsApp.'
                    : aberto.selo === 'assinatura'
                    ? 'Incluído no Eu Te Ensino e nas duas mentorias.'
                    : 'Entrada por candidatura. Inclui todos os cursos e o Felice CRM.')}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
