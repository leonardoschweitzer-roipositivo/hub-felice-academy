'use client';

import { useEffect, useState } from 'react';
import { AssinarLink } from './AssinarLink';
import { ASSINATURA } from './content';

/* Barra fixa de assinatura no celular. Aparece depois da hero e some
   quando a seção de planos está na tela (lá os botões já estão visíveis). */
export function BarraMobile() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const planos = document.getElementById('planos');
    let planosNaTela = false;
    const io = planos
      ? new IntersectionObserver(([e]) => {
          planosNaTela = e.isIntersecting;
          atualizar();
        })
      : null;
    if (planos && io) io.observe(planos);

    function atualizar() {
      setVisivel(window.scrollY > window.innerHeight * 0.9 && !planosNaTela);
    }
    atualizar();
    window.addEventListener('scroll', atualizar, { passive: true });
    return () => {
      window.removeEventListener('scroll', atualizar);
      io?.disconnect();
    };
  }, []);

  return (
    <div className={`hm-barra${visivel ? ' is-visivel' : ''}`} aria-hidden={!visivel}>
      <div className="hm-barra-txt">
        <b>{ASSINATURA.nome}</b>
        <span>
          {ASSINATURA.parcela.vezes} {ASSINATURA.parcela.valor} · todos os cursos
        </span>
      </div>
      <AssinarLink className="btn btn-primary">Assinar</AssinarLink>
    </div>
  );
}
