import '@/styles/liberacao.css';
import { Check } from '@/components/felice/ui/icons';
import { FormularioLiberacao } from './FormularioLiberacao';
import type { SlugLiberacao } from './config';

const PASSOS = [
  'Você preenche o cadastro.',
  'Envia a mensagem que já abre pronta no WhatsApp.',
  'A equipe libera o seu acesso.',
];

/** Seção do cadastro (#cadastro): o que a pessoa recebe e o formulário. */
export function SecaoLiberacao({
  slug,
  titulo,
  inclui,
}: {
  slug: SlugLiberacao;
  titulo: string;
  inclui: string[];
}) {
  return (
    <section className="sec offer lib-sec" id="cadastro">
      <div className="wrap">
        <div className="sec-head center reveal">
          <span className="eyebrow" style={{ justifyContent: 'center' }}>
            Acesso gratuito
          </span>
          <h2>
            Libere <span className="gold-grad">{titulo}</span> sem pagar nada
          </h2>
        </div>

        <div className="offer-card lib-card reveal d1">
          <div className="lib-lado">
            <h3>O que você recebe</h3>
            <ul className="lib-lista">
              {inclui.map((item) => (
                <li key={item}>
                  <Check size={18} stroke="currentColor" /> {item}
                </li>
              ))}
            </ul>
            <h3>Como funciona</h3>
            <ol className="lib-passos">
              {PASSOS.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ol>
          </div>
          <div className="lib-lado lib-lado--form">
            <FormularioLiberacao slug={slug} />
          </div>
        </div>
      </div>
    </section>
  );
}
