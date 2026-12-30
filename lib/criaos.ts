// Commercial plan data shared by the landing page and checkout form.
// Payment links never provision accounts; CriaTech verifies payment separately.
export const CRIAOS_PLANS = [
  { id: 'equipe', name: 'Equipe', price: 90, people: 'Até 5 técnicos', description: 'Para equipes que querem organizar o dia a dia e crescer.', checkout: 'https://mpago.la/137JU8o', featured: false },
  { id: 'escala', name: 'Escala', price: 180, people: 'Técnicos ilimitados', description: 'Para operações que precisam crescer sem limites de técnicos.', checkout: 'https://mpago.la/13xY4EL', featured: true },
] as const;
export type CriaOSPlanId = typeof CRIAOS_PLANS[number]['id'];
export const CRIAOS_LOGIN = 'https://finpilot-ai.online/login';
export const CRIAOS_INTEREST_KEY = 'criaos:interesse';
export function getCriaOSPlan(id: unknown) {
  return CRIAOS_PLANS.find(plan => plan.id === id) ?? CRIAOS_PLANS[0];
}
