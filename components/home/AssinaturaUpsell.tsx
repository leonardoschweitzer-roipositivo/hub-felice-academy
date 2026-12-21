import Link from 'next/link';
import '@/styles/assinatura-upsell.css';
import { ASSINATURA } from './content';

/* Faixa "ou tenha tudo na assinatura", no fim das landings dos cursos.
   Leva para os planos da home (e não direto ao checkout) para a pessoa
   ver o que entra no plano antes de decidir. O preço vem de
   components/home/content.ts, a mesma fonte da home. */
export function AssinaturaUpsell({
  curso,
  gratuito = false,
}: {
  curso: string;
  /** Página de conteúdo gratuito: oferece os outros cursos, não este. */
  gratuito?: boolean;
}) {
  return (
    <section className="au-faixa" aria-labelledby="au-titulo">
      <div className="au-card">
        <div className="au-txt">
          <span className="au-eyebrow">Assinatura {ASSINATURA.nome}</span>
          <h2 id="au-titulo">
            {gratuito
              ? `${curso} é só o começo. `
              : `${curso} também está na assinatura. `}
            <span className="au-ouro">Leve todos os cursos.</span>
          </h2>
          <p>
            {gratuito
              ? 'Maestria Zigomática, CRC e Recepção'
              : 'Zigomático, Maestria, CRC, Recepção e Kit Gestão F4'}{' '}
            num acesso só, por{' '}
            {ASSINATURA.parcela.vezes} de {ASSINATURA.parcela.valor} no cartão.
          </p>
        </div>
        <Link href="/#planos" className="btn btn-primary btn-lg au-cta">
          Conhecer a assinatura <span aria-hidden>→</span>
        </Link>
      </div>
    </section>
  );
}
