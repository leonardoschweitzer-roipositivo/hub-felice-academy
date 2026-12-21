'use client';

import type { ReactNode } from 'react';

/* Botão que abre o WhatsApp com a mensagem pronta. Conta no Meta como
   Contact: não há checkout nem preço por trás dele. */
export function ContatoLink({
  href,
  evento,
  className = 'btn btn-primary',
  children,
}: {
  href: string;
  /** content_name do evento Contact. */
  evento: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => window.fbq?.('track', 'Contact', { content_name: evento })}
    >
      {children}
    </a>
  );
}
