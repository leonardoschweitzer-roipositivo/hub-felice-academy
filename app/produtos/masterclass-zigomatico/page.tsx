import type { Metadata } from 'next';
import { Poppins, Lato } from 'next/font/google';
import { MasterclassLanding } from '@/components/masterclass-zigomatico/MasterclassLanding';
import { ViewContent } from '@/components/tracking/ViewContent';
import { paginaMeta } from '@/lib/seo';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-felice-display',
  display: 'swap',
});

const lato = Lato({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  variable: '--font-felice-body',
  display: 'swap',
});

export const metadata: Metadata = paginaMeta({
  title: 'Masterclass gratuita Zigomático Descomplicado — Dr. Sócrates Tavares | Felice Academy',
  description:
    'Entenda os princípios dos implantes zigomáticos em poucas horas, com casos reais comentados pelo Dr. Sócrates Tavares. Masterclass gratuita: faça o cadastro e a equipe libera o acesso pelo WhatsApp.',
});

export default function MasterclassZigomaticoPage() {
  return (
    <div className={`${poppins.variable} ${lato.variable}`}>
      <ViewContent slug="masterclass-zigomatico" />
      <MasterclassLanding />
    </div>
  );
}
