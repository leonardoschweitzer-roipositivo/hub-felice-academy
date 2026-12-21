'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { FeliceLogo } from '@/components/felice/ui/FeliceLogo';
import { AssinarLink } from './AssinarLink';

const LINKS = [
  { href: '#cursos', label: 'Cursos' },
  { href: '#crm', label: 'Felice CRM' },
  { href: '#planos', label: 'Planos' },
  { href: '#depoimentos', label: 'Depoimentos' },
];

export function HomeHeader() {
  const ref = useRef<HTMLElement>(null);
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => el.classList.toggle('scrolled', window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!aberto) return;
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setAberto(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [aberto]);

  return (
    <header className={`felice-header hm-header${aberto ? ' is-aberto' : ''}`} ref={ref}>
      <div className="wrap nav">
        <a className="brand" href="#topo" aria-label="Felice Academy, início">
          <FeliceLogo height={36} />
        </a>

        <nav className="hm-nav" aria-label="Seções da página">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setAberto(false)}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hm-nav-acoes">
          <Link href="/plataforma" className="hm-aluno">
            Já sou aluno
          </Link>
          <AssinarLink className="btn btn-primary hm-nav-cta">Assinar</AssinarLink>
          <button
            type="button"
            className="hm-burger"
            aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={aberto}
            onClick={() => setAberto((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
