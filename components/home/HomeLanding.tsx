import '@/styles/felice.css';
import '@/styles/home.css';

import Image from 'next/image';
import Link from 'next/link';
import { HomeHeader } from './HomeHeader';
import { Hero } from './Hero';
import { Catalogo } from './Catalogo';
import { Depoimentos } from './Depoimentos';
import { BarraMobile } from './BarraMobile';
import { AssinarLink } from './AssinarLink';
import { ContatoLink } from './ContatoLink';
import { Efeitos } from './Efeitos';
import { Footer } from '@/components/felice/sections/Footer';
import { RevealOnScroll } from '@/components/felice/ui/RevealOnScroll';
import { WhatsappFloat } from '@/components/felice/ui/WhatsappFloat';
import { PandaPreconnect } from '@/components/felice/ui/PandaPreconnect';
import { ViewContent } from '@/components/tracking/ViewContent';
import { FAQ_GRATUITO, FILEIRAS_HOME, GRATUITOS, GRATUITOS_ATIVO } from './gratuitos';
import {
  AGENTES,
  ASSINATURA,
  CLINICA_FELICE,
  COMPARATIVO,
  CREDS,
  CRM,
  DEPOIMENTOS,
  EQUIPE,
  FAQ,
  MENTORIAS,
  PACOTES,
  PROVA,
  PROVA_COM_GRATUITOS,
  VERBOS,
} from './content';

/* ============================================================
   HOME · Felice Academy — venda por assinatura (dez/2026)
   Ordem: Hero → Prova → Catálogo → Gratuitos → Aprenda/Aplique/Seja
   orientado → CRM → Agentes → Equipe → Planos → Mentorias → Depoimentos → Dr. Sócrates →
   Garantia + FAQ → Chamada final.
   Copy, planos e preço em ./content.ts.
   A home antiga (vitrine) segue em components/hub e ainda serve /produtos.
   ============================================================ */

function Check() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}
function Traco() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
      <path d="M6 12h12" />
    </svg>
  );
}

function Celula({ v }: { v: string }) {
  if (v === 'sim')
    return (
      <span className="hm-cmp-sim">
        <Check />
        <span className="sr-only">Sim</span>
      </span>
    );
  if (v === 'não')
    return (
      <span className="hm-cmp-nao">
        <Traco />
        <span className="sr-only">Não</span>
      </span>
    );
  return <span>{v}</span>;
}

/* Mock animado do CRM: ilustrativo, sem número de resultado. As animações
   só começam quando o bloco ganha `.in` (RevealOnScroll). */
function CrmMock() {
  const slots = [
    [1, 0, 1, 1, 0],
    [0, 1, 1, 0, 1],
    [1, 1, 0, 1, 1],
    [0, 1, 1, 1, 0],
  ];
  return (
    <div className="hm-crm-mock reveal d2" data-tilt="">
      <div className="hm-crm-barra">
        <i />
        <i />
        <i />
        <span>Felice CRM</span>
      </div>
      <div className="hm-crm-corpo">
        <aside className="hm-crm-lado" aria-hidden="true">
          {['Agenda', 'Pacientes', 'Funil', 'Indicadores'].map((t, i) => (
            <span key={t} className={i === 0 ? 'is-ativo' : ''}>
              {t}
            </span>
          ))}
        </aside>
        <div className="hm-crm-area">
          <div className="hm-crm-bloco">
            <small>Agenda da semana</small>
            <div className="hm-crm-agenda">
              {slots.flatMap((linha, l) =>
                linha.map((s, c) => (
                  <span
                    key={`${l}-${c}`}
                    className={s ? 'is-cheio' : ''}
                    style={{ '--d': `${(l * 5 + c) * 0.07}s` } as React.CSSProperties}
                  />
                )),
              )}
            </div>
          </div>
          <div className="hm-crm-bloco">
            <small>Funil de orçamentos</small>
            <div className="hm-crm-funil">
              {['Contato', 'Avaliação', 'Orçamento', 'Fechado'].map((t, i) => (
                <div key={t} className="hm-crm-etapa">
                  <em>{t}</em>
                  <span style={{ '--d': `${0.4 + i * 0.25}s` } as React.CSSProperties} />
                  {i < 3 && <span style={{ '--d': `${0.6 + i * 0.25}s` } as React.CSSProperties} />}
                </div>
              ))}
              <span className="hm-crm-cartao" aria-hidden="true" />
            </div>
          </div>
          <div className="hm-crm-bloco">
            <small>Indicadores</small>
            <div className="hm-crm-barras">
              {[38, 52, 46, 64, 58, 76, 70, 88].map((h, i) => (
                <span key={i} style={{ '--h': `${h}%`, '--d': `${0.3 + i * 0.08}s` } as React.CSSProperties} />
              ))}
            </div>
          </div>
        </div>
      </div>
      <span className="hm-crm-selo">Tela ilustrativa</span>
    </div>
  );
}

export function HomeLanding() {
  return (
    <div className="felice felice-home" id="inicio">
      <HomeHeader />

      <main>
        <Hero />

        {/* Faixa de prova */}
        <section className="hm-prova" aria-label="O que a assinatura reúne">
          <div className="wrap hm-prova-grid">
            <div className="hm-prova-autor reveal">
              <Image src="/images/dr-socrates-tavares.jpg" alt="Dr. Sócrates Tavares" width={64} height={64} />
              <p>
                Criado e ensinado pelo <b>Dr. Sócrates Tavares</b>, cirurgião-dentista, especialista e mestre.
              </p>
            </div>
            {(GRATUITOS_ATIVO ? PROVA_COM_GRATUITOS : PROVA).map((p, i) => (
              <div key={p.label} className={`hm-prova-item reveal d${i + 1}`}>
                <b>{p.num}</b>
                <span>{p.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Catálogo */}
        <section className="hm-catalogo sec" id="cursos">
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="eyebrow">O catálogo</span>
              <h2>
                Tudo o que a assinatura <span className="gold-grad">libera para você.</span>
              </h2>
              <p className="lead">
                Clínica e negócio no mesmo acesso. E, se quiser o Dr. Sócrates ao seu lado, as mentorias
                incluem tudo isso.
              </p>
            </div>
            <Catalogo fileiras={FILEIRAS_HOME} />
          </div>
        </section>

        {/* Gratuitos: em produção só com os links de cadastro (./gratuitos.ts) */}
        {GRATUITOS_ATIVO && (
          <section className="hm-gratis" id="gratuitos">
            <div className="wrap">
              <div className="hm-gratis-head reveal">
                <span className="hm-gratis-tag">Gratuito</span>
                <h2>Comece de graça. Conheça a plataforma por dentro.</h2>
                <p>Dois conteúdos da Felice Academy liberados com um cadastro.</p>
              </div>
              <div className="hm-gratis-grid">
                {GRATUITOS.map((g, i) => (
                  <article key={g.id} className={`hm-gratis-card reveal d${i + 1}`}>
                    <div className="hm-gratis-img">
                      <Image src={g.imagem} alt="" fill sizes="(max-width: 760px) 40vw, 200px" />
                    </div>
                    <div className="hm-gratis-txt">
                      <small>{g.tipo}</small>
                      <h3>{g.nome}</h3>
                      <p>{g.texto}</p>
                      {g.cadastroUrl ? (
                        <a href={g.cadastroUrl} className="hm-gratis-btn">
                          {g.cta} <span aria-hidden="true">→</span>
                        </a>
                      ) : (
                        <>
                          <span className="hm-gratis-btn is-off">{g.cta}</span>
                          <em>Prévia: falta o link de cadastro</em>
                        </>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Aprenda · Aplique · Seja orientado */}
        <section className="hm-verbos sec">
          <div className="wrap">
            <div className="sec-head center reveal">
              <span className="eyebrow">O método inteiro</span>
              <h2>
                Aprenda, aplique e <span className="gold-grad">seja orientado.</span>
              </h2>
              <p className="lead">Três passos para sair do improviso, num só lugar.</p>
            </div>
            <div className="hm-verbos-grid">
              {VERBOS.map((v, i) => (
                <article key={v.verbo} className={`hm-verbo reveal d${i + 1}`} data-glow="">
                  <div className="hm-verbo-img">
                    <Image src={v.imagem} alt="" fill sizes="(max-width: 900px) 100vw, 360px" />
                    <span className="hm-verbo-n">0{i + 1}</span>
                  </div>
                  <div className="hm-verbo-corpo">
                    <span className="hm-verbo-rot">{v.verbo}</span>
                    <h3>{v.titulo}</h3>
                    <p>{v.texto}</p>
                    <ul>
                      {v.itens.map((t) => (
                        <li key={t}>
                          <Check /> {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Felice CRM */}
        <section className="hm-crm sec" id="crm">
          <div className="wrap hm-crm-grid">
            <div className="hm-crm-copy">
              <span className="eyebrow reveal">{CRM.eyebrow}</span>
              <h2 className="reveal d1">
                {CRM.titulo} <span className="gold-grad">{CRM.tituloOuro}</span>
              </h2>
              <p className="lead reveal d2">{CRM.lead}</p>
              <ul className="hm-crm-recursos">
                {CRM.recursos.map((r, i) => (
                  <li key={r.t} className={`reveal d${(i % 4) + 1}`}>
                    <b>{r.t}</b>
                    <span>{r.d}</span>
                  </li>
                ))}
              </ul>
              <p className="hm-crm-suporte reveal">{CRM.suporte}</p>
            </div>
            <CrmMock />
          </div>
        </section>

        {/* Agentes com Claude */}
        <section className="hm-agentes" id="agentes">
          <div className="wrap">
            <div className="hm-agentes-card reveal" data-glow="">
              <div>
                <span className="eyebrow">{AGENTES.eyebrow}</span>
                <h2>
                  {AGENTES.titulo} <span className="gold-grad">{AGENTES.tituloOuro}</span>
                </h2>
                <p>{AGENTES.texto}</p>
              </div>
              <ContatoLink href={AGENTES.href} evento="Agentes com Claude" className="btn btn-primary btn-lg">
                {AGENTES.cta} <span className="arrow">→</span>
              </ContatoLink>
            </div>
          </div>
        </section>

        {/* Para a sua equipe */}
        <section className="hm-equipe sec">
          <div className="wrap">
            <div className="sec-head center reveal">
              <span className="eyebrow">{EQUIPE.eyebrow}</span>
              <h2>
                {EQUIPE.titulo} <span className="gold-grad">{EQUIPE.tituloOuro}</span>
              </h2>
              <p className="lead">{EQUIPE.lead}</p>
            </div>
            <div className="hm-equipe-grid">
              {EQUIPE.cards.map((c, i) => (
                <article key={c.t} className={`hm-equipe-card reveal d${i + 1}`} data-glow="">
                  <Image src={c.imagem} alt="" fill sizes="(max-width: 760px) 100vw, 540px" />
                  <div className="hm-equipe-txt">
                    <h3>{c.t}</h3>
                    <p>{c.d}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Planos */}
        <section className="hm-planos sec" id="planos">
          <div className="wrap">
            <div className="sec-head center reveal">
              <span className="eyebrow">Planos</span>
              <h2>
                Pare de comprar curso solto. <span className="gold-grad">Tenha o método inteiro.</span>
              </h2>
              <p className="lead">
                Dois pacotes, quatro formas de entrar. Os cursos vêm em todas.
              </p>
            </div>

            {PACOTES.map((pac) => (
              <div key={pac.id} className={`hm-pacote hm-pacote--${pac.id}`}>
                <div className="hm-pacote-intro reveal">
                  <span className="hm-pacote-nome">{pac.nome}</span>
                  <h3>{pac.titulo}</h3>
                  <p>{pac.texto}</p>
                </div>
                {pac.opcoes.map((p, i) => (
                  <article
                    key={p.id}
                    className={`hm-plano reveal d${i + 1}${p.destaque ? ' hm-plano--destaque' : ''}`}
                    data-glow=""
                  >
                    {p.destaque && <span className="hm-plano-fita">Todos os cursos</span>}
                    <header>
                      <h4>{p.nome}</h4>
                      <p>{p.para}</p>
                    </header>
                    <div className="hm-plano-preco">
                      {p.preco ? (
                        <>
                          <b className="hm-plano-cand">{p.preco.titulo}</b>
                          <span>{p.preco.nota}</span>
                        </>
                      ) : (
                        <>
                          <small>{ASSINATURA.parcela.vezes}</small>
                          <b>{ASSINATURA.parcela.valor}</b>
                          <span>no cartão · plano de 12 meses</span>
                        </>
                      )}
                    </div>
                    <ul>
                      {p.itens.map((it) => (
                        <li key={it.t} className={it.ok ? '' : 'is-fora'}>
                          {it.ok ? <Check /> : <Traco />} {it.t}
                          {!it.ok && <span className="sr-only"> (não incluso)</span>}
                        </li>
                      ))}
                    </ul>
                    {p.acao === 'assinar' ? (
                      <AssinarLink className="btn btn-primary btn-block" magnet>
                        {p.cta} <span className="arrow">→</span>
                      </AssinarLink>
                    ) : p.acao === 'contato' ? (
                      <ContatoLink href={p.href} evento="Eu Te Ensino com CRM" className="btn btn-ghost btn-block">
                        {p.cta}
                      </ContatoLink>
                    ) : (
                      <Link href={p.href} className="btn btn-ghost btn-block">
                        {p.cta}
                      </Link>
                    )}
                    <p className="hm-plano-nota">{p.nota}</p>
                  </article>
                ))}
              </div>
            ))}

            <div className="hm-cmp reveal">
              <h3>Compare os planos</h3>
              <div className="hm-cmp-rolagem">
                <table>
                  <thead>
                    <tr>
                      <th scope="col">
                        <span className="sr-only">Item</span>
                      </th>
                      <th scope="col">
                        Eu Te Ensino <small>Só os cursos</small>
                      </th>
                      <th scope="col">
                        Eu Te Ensino <small>Cursos + CRM</small>
                      </th>
                      <th scope="col">
                        Eu Te Oriento <small>Gestão F4</small>
                      </th>
                      <th scope="col">
                        Eu Te Oriento <small>Zigomático</small>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {COMPARATIVO.map((l) => (
                      <tr key={l.item}>
                        <th scope="row">{l.item}</th>
                        {l.v.map((v, i) => (
                          <td key={i}>
                            <Celula v={v} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <p className="hm-consultoria reveal">
              Prefere uma auditoria da clínica em 4 semanas?{' '}
              <Link href="/produtos/consultoria">Conheça a Consultoria Gestão F4 →</Link>
            </p>
          </div>
        </section>

        {/* Mentorias em destaque */}
        <section className="hm-mentorias sec" id="mentorias">
          <div className="wrap">
            <div className="sec-head center reveal">
              <span className="eyebrow">Eu Te Oriento</span>
              <h2>
                Quando você quer o Dr. Sócrates <span className="gold-grad">ao seu lado.</span>
              </h2>
              <p className="lead">
                As duas mentorias incluem todos os cursos e o Felice CRM, mais o acompanhamento de perto na
                trilha que você escolher.
              </p>
            </div>
            <div className="hm-mentorias-grid">
              {MENTORIAS.map((m, i) => (
                <article key={m.trilha} className={`hm-mentoria reveal d${i + 1}`} data-glow="">
                  <Image src={m.imagem} alt="" fill sizes="(max-width: 900px) 100vw, 560px" />
                  <div className="hm-mentoria-txt">
                    <span className="hm-mentoria-trilha">Trilha {m.trilha}</span>
                    <h3>{m.titulo}</h3>
                    <p>{m.texto}</p>
                    <div className="hm-mentoria-cta">
                      <Link href={m.candidatura} className="btn btn-primary">
                        Quero me candidatar <span className="arrow">→</span>
                      </Link>
                      <Link href={m.href} className="btn btn-ghost">
                        Conhecer a mentoria
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Depoimentos */}
        <section className="hm-depoimentos sec" id="depoimentos">
          <div className="wrap">
            <div className="sec-head center reveal">
              <span className="eyebrow">Depoimentos</span>
              <h2>
                Quem já estudou com o Dr. Sócrates <span className="gold-grad">conta como foi.</span>
              </h2>
            </div>
            <Depoimentos itens={DEPOIMENTOS} />
          </div>
        </section>

        {/* Dr. Sócrates */}
        <section className="hm-autor sec" id="dr-socrates">
          <div className="wrap hm-autor-grid">
            <div className="hm-autor-foto reveal" data-tilt="">
              <Image
                src="/images/dr-socrates-tavares.jpg"
                alt="Dr. Sócrates Tavares"
                fill
                sizes="(max-width: 900px) 90vw, 440px"
              />
            </div>
            <div className="hm-autor-copy">
              <span className="eyebrow reveal">Quem ensina</span>
              <h2 className="reveal d1">
                Dr. <span className="gold-grad">Sócrates Tavares</span>
              </h2>
              <p className="lead reveal d2">
                Cirurgião-dentista, especialista e mestre, que transformou a prática clínica e a gestão da
                própria clínica em método. Na Felice Academy, ele ensina gestão e odontologia; a equipe
                ensina processos, marketing e vendas.
              </p>
              <ul className="hm-creds reveal d3">
                {CREDS.map((c) => (
                  <li key={c}>
                    <Check /> {c}
                  </li>
                ))}
              </ul>
              <div className="hm-clinica reveal d4">
                <div className="hm-clinica-nums">
                  {CLINICA_FELICE.numeros.map((n) => (
                    <div key={n.label}>
                      <b>{n.num}</b>
                      <span>{n.label}</span>
                    </div>
                  ))}
                </div>
                <p className="hm-fonte">Fonte: {CLINICA_FELICE.fonte}.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Garantia + FAQ */}
        <section className="hm-faq sec" id="faq">
          <div className="wrap hm-faq-grid">
            <div className="hm-garantia reveal" data-glow="">
              <div className="hm-garantia-selo" aria-hidden="true">
                <b>7</b>
                <span>dias</span>
              </div>
              <h3>Garantia de 7 dias</h3>
              <p>
                Assine, entre na plataforma e conheça os cursos. Se não for para você, devolvemos o valor pago
                dentro do prazo.
              </p>
            </div>
            <div className="hm-faq-lista">
              <span className="eyebrow reveal">Perguntas frequentes</span>
              <h2 className="reveal d1">Antes de assinar</h2>
              {(GRATUITOS_ATIVO ? [...FAQ, FAQ_GRATUITO] : FAQ).map((f, i) => (
                <details key={f.q} className={`hm-faq-item reveal d${(i % 4) + 1}`}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Chamada final */}
        <section className="hm-final sec">
          <div className="hm-particulas" aria-hidden="true">
            {Array.from({ length: 10 }).map((_, i) => (
              <span key={i} style={{ '--i': i } as React.CSSProperties} />
            ))}
          </div>
          <div className="wrap hm-final-inner reveal">
            <span className="eyebrow">Eu Te Ensino</span>
            <h2>
              Sua clínica e sua equipe saem do improviso <span className="gold-grad">com um só acesso.</span>
            </h2>
            <p className="lead">
              Todos os cursos e o Kit Gestão F4 por {ASSINATURA.parcela.vezes}{' '}
              {ASSINATURA.parcela.valor} no cartão.
            </p>
            <div className="hm-hero-cta">
              <AssinarLink magnet className="btn btn-primary btn-lg hm-btn-magnet">
                Quero assinar <span className="arrow">→</span>
              </AssinarLink>
              <a href="#mentorias" className="btn btn-ghost btn-lg">
                Prefiro a mentoria
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <BarraMobile />
      <WhatsappFloat />
      <PandaPreconnect />
      <ViewContent slug="eu-te-ensino" />
      <Efeitos />
      <RevealOnScroll />
    </div>
  );
}
