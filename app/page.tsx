import type { Metadata } from 'next';
import { Poppins, Lato } from 'next/font/google';
import { HomeLanding } from '@/components/home/HomeLanding';
import { paginaMeta } from '@/lib/seo';

// Mesmas fontes do design system Felice (Poppins display + Lato body).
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
  title: 'Felice Academy — Todos os cursos do Dr. Sócrates em uma assinatura',
  description:
    'Assinatura Felice Academy: todos os cursos do Dr. Sócrates Tavares, do zigomático ao treinamento da CRC e da recepção, com o Felice CRM incluso. E mentorias para quem quer acompanhamento de perto.',
});

export default function HomePage() {
  return (
    <div className={`${poppins.variable} ${lato.variable}`}>
      <HomeLanding />
    </div>
  );
}
