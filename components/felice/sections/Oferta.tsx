import { SecaoLiberacao } from '@/components/liberacao/SecaoLiberacao';

const INCLUI = [
  'Procedimento Operacional Padrão',
  'Scripts de Atendimento',
  'Scripts de Agendamento',
  'Calendário Editorial de Marketing',
  'Assistente F4, busca e simuladores',
];

/** Cadastro da liberação gratuita (até 21/12/2026 era a oferta de R$ 97). */
export function Oferta() {
  return <SecaoLiberacao slug="kitgestaof4" titulo="o Kit Gestão F4" inclui={INCLUI} />;
}
