import '@/styles/felice.css';
import { AssinaturaUpsell } from '@/components/home/AssinaturaUpsell';
import '@/styles/maestria.css';

// import { MaestriaHeader } from './MaestriaHeader';
import {
  MaestriaHero,
  MaestriaNumeros,
  MaestriaProblema,
  MaestriaMetodo,
  MaestriaModulos,
  MaestriaBonus,
  MaestriaPlataforma,
  MaestriaAutoridade,
  MaestriaOferta,
  MaestriaFinal,
} from './MaestriaSections';
import { MaestriaCasos } from './MaestriaCasos';
import { MaestriaDepoimentos, MaestriaGarantia } from './MaestriaProvaGarantia';
import { MaestriaFaq } from './MaestriaFaq';
import { MaestriaFooter } from './MaestriaFooter';

import { RevealOnScroll } from '@/components/felice/ui/RevealOnScroll';
import { PandaPreconnect } from '@/components/felice/ui/PandaPreconnect';
import { WhatsappFloat } from '@/components/felice/ui/WhatsappFloat';
import { WHATSAPP_URL } from './content';

/* ============================================================
   MAESTRIA ZIGOMÁTICA — landing de vendas (padrão Felice / dourado).
   Curso premium do Dr. Sócrates Tavares (implantes zigomáticos).
   Fork estrutural da Gestão F4, ticket alto. Curso gravado, acesso
   imediato: sem escassez de turma, vaga ou prazo.

   Ordem: Header → Hero → Números → Problema →
   Método → Módulos → Bônus → Plataforma → Autoridade →
   Depoimentos → Oferta → Garantia → FAQ → CTA final → Footer.

   ⚠️ TROCAR antes de publicar (em ./content.ts): link de checkout,
      vídeos dos depoimentos. Foto de hero opcional.
   ============================================================ */

export function MaestriaLanding() {
  return (
    <div
      className="felice felice-maestria mz-page has-urgency-bar mz-sem-header"
      style={{ '--urgency-h': '0px' } as React.CSSProperties}
    >
      {/* Sem barra de urgência: `has-urgency-bar` fica só porque o padding-top do hero
          depende dela; `--urgency-h: 0px` deixa o hero como numa página sem barra. */}
      {/* Header escondido a pedido do Leo (16/09/2026). Para trazer de volta:
          descomente o <MaestriaHeader /> e tire `mz-sem-header` do wrapper
          — é essa classe que devolve ao hero o espaço do header fixo. */}
      {/* <MaestriaHeader /> */}

      <main>
        <MaestriaHero />
        <MaestriaNumeros />
        <MaestriaProblema />
        <MaestriaMetodo />
        <MaestriaCasos />

        <div className="wrap">
          <div className="divider" />
        </div>

        <MaestriaModulos />
        <MaestriaBonus />
        <MaestriaPlataforma />
        <MaestriaAutoridade />
        <MaestriaDepoimentos />
        <MaestriaOferta />
        <MaestriaGarantia />
        <MaestriaFaq />
        <MaestriaFinal />
      </main>

      <AssinaturaUpsell curso="A Maestria Zigomática" />
      <MaestriaFooter />

      <WhatsappFloat href={WHATSAPP_URL} />
      <PandaPreconnect />
      <RevealOnScroll />
    </div>
  );
}
