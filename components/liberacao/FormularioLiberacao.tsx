'use client';

/* ============================================================
   Cadastro da liberação gratuita. Ao enviar: registra o lead em
   /api/liberacao/, dispara o Lead (Pixel + CAPI, mesmo event_id) e abre o
   WhatsApp da equipe com o pedido já escrito.

   O registro nunca trava o WhatsApp: é pela mensagem que a equipe libera.
   ============================================================ */

import { useState, type FormEvent } from 'react';
import { whatsappUrl } from '@/lib/whatsapp/contato';
import { fireLead } from '@/components/tracking/application';
import { COOKIE_CLICK } from '@/components/tracking/MetaPixel';
import { getCookie } from '@/lib/tracking/cookies';
import {
  CHAVES_ATRIBUICAO,
  LIBERACOES,
  digitos,
  emailValido,
  nomeValido,
  telefoneValido,
  type Atribuicao,
  type SlugLiberacao,
} from './config';

function mascarar(v: string): string {
  const d = digitos(v).slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

/* UTMs e id de clique para o CRM. Se a URL atual traz qualquer um deles, vale
   só ela; senão, o clique guardado pelo MetaPixel. Nunca soma os dois: seriam
   cliques diferentes. */
function lerAtribuicao(): Atribuicao {
  const extrair = (query: string) => {
    const params = new URLSearchParams(query);
    const achado: Atribuicao = {};
    CHAVES_ATRIBUICAO.forEach((k) => {
      const v = params.get(k);
      if (v) achado[k] = v;
    });
    return achado;
  };
  try {
    const daUrl = extrair(window.location.search);
    return Object.keys(daUrl).length ? daUrl : extrair(getCookie(COOKIE_CLICK) ?? '');
  } catch {
    return {}; // cookie corrompido não pode travar o cadastro
  }
}

export function FormularioLiberacao({ slug }: { slug: SlugLiberacao }) {
  const produto = LIBERACOES[slug];
  const [nome, setNome] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [aceite, setAceite] = useState(false);
  const [tocou, setTocou] = useState(false);
  /** Link do WhatsApp depois do envio; null = formulário ainda aberto. */
  const [linkEnviado, setLinkEnviado] = useState<string | null>(null);

  const nomeOk = nomeValido(nome);
  const foneOk = telefoneValido(whatsapp);
  const emailOk = emailValido(email);

  const erro = !nomeOk
    ? 'Escreva seu nome.'
    : !foneOk
      ? 'Confira o WhatsApp: use DDD e número.'
      : !emailOk
        ? 'Confira o e-mail.'
        : !aceite
          ? 'Marque a autorização para continuar.'
          : null;

  const enviar = (e: FormEvent) => {
    e.preventDefault();
    setTocou(true);
    if (erro) return;

    const contato = { nome: nome.trim(), whatsapp: whatsapp.trim(), email: email.trim() };
    const url = whatsappUrl(
      [
        `Olá! Quero liberar meu acesso gratuito: ${produto.nome}.`,
        '',
        `*Origem:* ${produto.origem}`,
        `*Nome:* ${contato.nome}`,
        `*WhatsApp:* ${contato.whatsapp}`,
        `*E-mail:* ${contato.email}`,
      ].join('\n'),
    );

    const tracking = fireLead(slug, produto.pagina, 'liberacao-gratuita');
    fetch('/api/liberacao/', {
      // Barra final obrigatória: `trailingSlash: true` no next.config.
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      // Sobrevive à troca de aba ou de página.
      keepalive: true,
      body: JSON.stringify({
        produto: slug,
        contato,
        aceite: true,
        tracking,
        atribuicao: lerAtribuicao(),
      }),
    }).catch((err) => console.error('[liberacao] lead não registrado', err));

    /* Ainda dentro do gesto do usuário: depois de um await o Safari bloqueia
       a aba nova. Se for bloqueada, o botão da tela seguinte resolve. */
    const aba = window.open(url, '_blank');
    if (aba) aba.opener = null;
    setLinkEnviado(url);
  };

  if (linkEnviado) {
    return (
      <div className="lib-ok" role="status">
        <h3>Falta um passo: envie a mensagem no WhatsApp</h3>
        <p>
          Abrimos uma conversa com a nossa equipe com o seu pedido já escrito. Toque em enviar por
          lá, e a equipe libera o seu acesso.
        </p>
        <a
          href={linkEnviado}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary btn-lg btn-block"
        >
          Abrir o WhatsApp <span className="arrow">→</span>
        </a>
        <button type="button" className="lib-corrigir" onClick={() => setLinkEnviado(null)}>
          Corrigir meus dados
        </button>
      </div>
    );
  }

  return (
    <form className="lib-form" onSubmit={enviar} noValidate>
      <label className="lib-campo">
        <span>Seu nome</span>
        <input
          name="nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          autoComplete="name"
          maxLength={120}
          required
          aria-invalid={tocou && !nomeOk}
        />
      </label>
      <label className="lib-campo">
        <span>Seu WhatsApp</span>
        <input
          name="whatsapp"
          type="tel"
          value={whatsapp}
          onChange={(e) => setWhatsapp(mascarar(e.target.value))}
          autoComplete="tel-national"
          placeholder="(00) 00000-0000"
          required
          aria-invalid={tocou && !foneOk}
        />
      </label>
      <label className="lib-campo">
        <span>Seu e-mail</span>
        <input
          name="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          maxLength={200}
          required
          aria-invalid={tocou && !emailOk}
        />
      </label>
      <label className="lib-aceite">
        <input type="checkbox" checked={aceite} onChange={(e) => setAceite(e.target.checked)} />
        <span>
          Autorizo a Felice Academy a falar comigo pelo WhatsApp e por e-mail. Li a{' '}
          <a href="/privacidade/" target="_blank" rel="noopener noreferrer">
            Política de Privacidade
          </a>
          .
        </span>
      </label>

      {tocou && erro && (
        <p className="lib-erro" role="alert">
          {erro}
        </p>
      )}

      <button type="submit" className="btn btn-primary btn-lg btn-block">
        Liberar meu acesso <span className="arrow">→</span>
      </button>
      <p className="lib-dica">Ao enviar, o WhatsApp da nossa equipe abre com o pedido pronto.</p>
    </form>
  );
}
