'use client';

import Link from 'next/link';
import { useEffect, useState, type FormEvent } from 'react';
import { waLink } from '@/lib/data';
import { CRIAOS_INTEREST_KEY, CRIAOS_PLANS, getCriaOSPlan, type CriaOSPlanId } from '@/lib/criaos';

type Interest = { company: string; email: string; plan: CriaOSPlanId; createdAt?: number };
const openedKey = 'criaos:whatsapp-opened';

function validInterest(value: unknown): Interest | null {
  if (!value || typeof value !== 'object') return null;
  const item = value as Record<string, unknown>;
  if (typeof item.company !== 'string' || !item.company.trim() || typeof item.email !== 'string' || !item.email.trim()) return null;
  if (typeof item.createdAt === 'number' && Date.now() - item.createdAt > 86400000) return null;
  const knownPlan = CRIAOS_PLANS.some(plan => plan.id === item.plan || plan.name === item.plan) || ['equipe', 'escala', 'Equipe', 'Escala'].includes(String(item.plan));
  if (!knownPlan) return null;
  return { company: item.company.trim().slice(0, 120), email: item.email.trim().slice(0, 254), plan: getCriaOSPlan(item.plan).id, createdAt: typeof item.createdAt === 'number' ? item.createdAt : undefined };
}

function contactLink(data: Interest) {
  const plan = getCriaOSPlan(data.plan);
  return waLink(`Olá! Voltei do checkout do CriaOS. Empresa: ${data.company}. Plano: ${plan.name} (R$ ${plan.price}/mês). E-mail para login: ${data.email}. Podem conferir o pagamento e me orientar sobre a ativação?`);
}

export default function CriaOSReturn() {
  const [data, setData] = useState<Interest>({ company: '', email: '', plan: 'basic' });
  const [ready, setReady] = useState(false);
  const [automatic, setAutomatic] = useState(false);

  useEffect(() => {
    let saved: string | null = null;
    try { saved = sessionStorage.getItem(CRIAOS_INTEREST_KEY) || localStorage.getItem(CRIAOS_INTEREST_KEY); } catch { /* O formulário abaixo continua disponível. */ }
    let parsed: Interest | null = null;
    try { parsed = validInterest(JSON.parse(saved || 'null')); } catch { /* O formulário abaixo continua disponível. */ }
    if (parsed) {
      setData(parsed);
      try {
        if (sessionStorage.getItem(openedKey) !== saved) {
          setAutomatic(true);
          sessionStorage.setItem(openedKey, saved || '');
          const timer = window.setTimeout(() => window.location.assign(contactLink(parsed)), 1200);
          setReady(true);
          return () => window.clearTimeout(timer);
        }
      } catch { /* O botão permanece disponível. */ }
    }
    setReady(true);
  }, []);

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    window.location.assign(contactLink({ ...data, company: data.company.trim(), email: data.email.trim().toLowerCase() }));
  }

  if (!ready) return <main className="criaos-return" aria-busy="true" />;
  return <main className="criaos-return"><div className="criaos-return-card">
    <span className="criaos-kicker">AGUARDANDO CONFERÊNCIA</span>
    <h1>Vamos confirmar sua contratação.</h1>
    <p>O retorno do checkout não confirma que o pagamento foi aprovado. A CriaTech confere a cobrança antes de liberar seu acesso.</p>
    <p>{automatic ? 'O WhatsApp abrirá com seus dados preenchidos.' : 'Informe os dados da empresa para abrir uma mensagem pronta no WhatsApp.'}</p>
    <form onSubmit={send}>
      <label>Nome da empresa<input required maxLength={120} autoComplete="organization" value={data.company} onChange={event => setData({ ...data, company: event.target.value })} /></label>
      <label>E-mail para login<input required type="email" maxLength={254} autoComplete="email" value={data.email} onChange={event => setData({ ...data, email: event.target.value })} /></label>
      <label>Plano<select value={data.plan} onChange={event => setData({ ...data, plan: event.target.value as CriaOSPlanId })}>{CRIAOS_PLANS.map(plan => <option key={plan.id} value={plan.id}>{plan.name} · R$ {plan.price}/mês</option>)}</select></label>
      <button type="submit">Abrir WhatsApp</button>
    </form>
    <p><Link href="/criaos/#planos">Voltar aos planos</Link></p>
  </div></main>;
}
