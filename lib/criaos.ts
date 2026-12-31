// Commercial plan data shared by the landing page and checkout form.
// Payment links never provision accounts; CriaTech verifies payment separately.
export const CRIAOS_PLANS = [
  { id: 'basic', name: 'Basic', price: 90, people: 'Até 5 técnicos', description: 'Para equipes que querem organizar o dia a dia.', checkout: 'https://mpago.la/137JU8o', featured: false, items: ['Ordens de serviço, clientes e histórico', 'Agenda e acompanhamento de rotas', 'Orçamentos e financeiro', 'Aplicativo Android para técnicos'] },
  { id: 'pro', name: 'Pro', price: 180, people: 'Técnicos ilimitados', description: 'Todos os recursos para operações que precisam crescer.', checkout: 'https://mpago.la/13xY4EL', featured: true, items: ['Tudo do Basic', 'Estoque com baixa de materiais', 'Integração com WhatsApp', 'Assistente de IA'] },
] as const;
export type CriaOSPlanId = typeof CRIAOS_PLANS[number]['id'];
export const CRIAOS_LOGIN = 'https://finpilot-ai.online/login';
export const CRIAOS_INTEREST_KEY = 'criaos:interesse';
export function getCriaOSPlan(id: unknown) {
  const normalized = id === 'equipe' || id === 'Equipe' ? 'basic' : id === 'escala' || id === 'Escala' ? 'pro' : id;
  return CRIAOS_PLANS.find(plan => plan.id === normalized) ?? CRIAOS_PLANS[0];
}
