import '@/styles/felice.css';

import { AssinaturaUpsell } from '@/components/home/AssinaturaUpsell';
import { whatsappUrl } from '@/lib/whatsapp/contato';
import { Header } from './sections/Header';
import { Hero } from './sections/Hero';
import { Numeros } from './sections/Numeros';
import { Problema } from './sections/Problema';
import { Assistente } from './sections/Assistente';
import { Componentes } from './sections/Componentes';
import { Plataforma } from './sections/Plataforma';
import { Autoridade } from './sections/Autoridade';
import { Oferta } from './sections/Oferta';
import { Faq } from './sections/Faq';
import { FinalCta } from './sections/FinalCta';
import { Footer } from './sections/Footer';

import { RevealOnScroll } from './ui/RevealOnScroll';
import { WhatsappFloat } from './ui/WhatsappFloat';

/* ============================================================
   FELICE ACADEMY · KIT GESTÃO F4 — página de liberação gratuita

   Até 21/12/2026 vendia o Kit por R$ 97. Agora gera o lead (#cadastro) e
   a equipe libera o acesso pelo WhatsApp: sem preço, checkout ou garantia.

   Estrutura componentizada: cada seção vive em ./sections/* e
   os elementos flutuantes/de urgência em ./ui/*.
   Para incluir, remover ou reordenar uma seção, basta editar a
   composição abaixo.

   ⚠️ DEPOIMENTOS fora do ar: os de sections/Depoimentos.tsx são
      FICTÍCIOS (nomes e clínicas inventados) e saíram da composição
      para não rodar anúncio com prova social falsa. Quando chegarem os
      reais (com autorização de uso), troque o conteúdo do arquivo e
      volte com <Depoimentos /> entre <Autoridade /> e <Oferta />.
   ============================================================ */

export function FeliceLanding() {
  return (
    // Sem barra de urgência nesta página: `has-urgency-bar` fica só porque é ela
    // que define o padding-top do hero no mobile (felice.css); `--urgency-h: 0px`
    // faz header e hero ficarem como numa página sem barra.
    <div
      className="felice has-urgency-bar"
      style={{ '--urgency-h': '0px' } as React.CSSProperties}
    >
      <Header />

      <main>
        <Hero />
        <Numeros />
        <Problema />
        <Assistente />

        <div className="wrap">
          <div className="divider" />
        </div>

        <Componentes />
        <Plataforma />
        <Autoridade />
        <Oferta />
        <Faq />
        <FinalCta />
      </main>

      {/* Única página onde os dois links extras do rodapé se aplicam: é a
          landing do Kit, tem a seção #metodo (as 4 entregas, em
          Componentes) e o cadastro. */}
      <AssinaturaUpsell curso="O Kit Gestão F4" gratuito />
      <Footer checkoutUrl="#cadastro" checkoutLabel="Acesso gratuito" metodoAnchor="#metodo" />

      {/* Flutuantes */}
      <WhatsappFloat
        href={whatsappUrl(
          'Olá! Tudo bem? Gostaria de mais informações sobre o Kit Gestão F4, por favor.',
        )}
      />

      {/* Ativa as animações de scroll em todos os .reveal */}
      <RevealOnScroll />
    </div>
  );
}
