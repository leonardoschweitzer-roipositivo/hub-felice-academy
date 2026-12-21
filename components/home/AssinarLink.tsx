'use client';

import type { ReactNode } from 'react';
import { ASSINATURA, ASSINAR_URL } from './content';

/* Botão "Quero assinar". Enquanto não existe oferta na Greenn, o destino é
   o WhatsApp com a mensagem pronta — e o evento é Contact, não
   InitiateCheckout, para não contar no Meta um checkout que não houve. */
export function AssinarLink({
  className = 'btn btn-primary btn-lg',
  children,
  magnet = false,
}: {
  className?: string;
  children: ReactNode;
  magnet?: boolean;
}) {
  const temCheckout = Boolean(ASSINATURA.checkoutUrl);
  const aoClicar = () => {
    window.fbq?.('track', temCheckout ? 'InitiateCheckout' : 'Contact', {
      content_name: 'Assinatura Eu Te Ensino',
      content_ids: ['eu-te-ensino'],
      content_type: 'product',
      currency: 'BRL',
    });
  };
  return (
    <a
      href={ASSINAR_URL}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
      onClick={aoClicar}
      {...(magnet ? { 'data-magnet': '' } : {})}
    >
      {children}
    </a>
  );
}
