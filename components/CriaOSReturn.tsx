'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { waLink } from '@/lib/data';
import { CRIAOS_INTEREST_KEY, CRIAOS_PLANS, getCriaOSPlan } from '@/lib/criaos';

const fallback = waLink('Olá! Gostaria de confirmar meu pagamento do CriaOS e solicitar a ativação.');

export default function CriaOSReturn() {
  const [contact, setContact] = useState(fallback);
  const [hasInterest, setHasInterest] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    // Checkout return is navigational only. Never treat URL parameters, client
    // storage or a browser redirect as evidence of an approved payment.
    try {
      const saved = sessionStorage.getItem(CRIAOS_INTEREST_KEY);
      const data = JSON.parse(saved || 'null');
      const knownPlan = CRIAOS_PLANS.some(item => item.id === data?.plan || item.name === data?.plan) || ['equipe', 'escala', 'Equipe', 'Escala'].includes(data?.plan);
      const plan = getCriaOSPlan(data?.plan);
      if (knownPlan && typeof data.company === 'string' && data.company.trim() && typeof data.email === 'string' && data.email.trim()) {
        setHasInterest(true);
        const link = waLink(`Olá! Voltei do checkout do CriaOS. Empresa: ${data.company.trim().slice(0,120)}. Plano: ${plan.name} (R$ ${plan.price}/mês). E-mail para login: ${data.email.trim().slice(0,254)}. Podem conferir o pagamento e me orientar sobre a ativação?`);
        setContact(link);
        if (saved && sessionStorage.getItem('criaos:whatsapp-opened') !== saved) {
          sessionStorage.setItem('criaos:whatsapp-opened', saved);
          window.setTimeout(() => window.location.assign(link), 1200);
        }
      }
    } catch { /* Manual contact remains available. */ }
    setReady(true);
  }, []);

  if (!ready) return <main className="criaos-return" aria-busy="true" />;
  if (!hasInterest) return <main className="criaos-return"><div className="criaos-return-card"><span className="criaos-kicker">CONTRATAÇÃO CRIAOS</span><h1>Comece pelos planos.</h1><p>Escolha um plano para iniciar a contratação.</p><Link href="/criaos/#planos">Ver planos</Link></div></main>;
  return <main className="criaos-return"><div className="criaos-return-card"><span className="criaos-kicker">AGUARDANDO CONFERÊNCIA</span><h1>Vamos confirmar sua contratação.</h1><p>Você retornou do checkout. Essa página não confirma que o pagamento foi aprovado e não libera acesso ao sistema.</p><p>O WhatsApp abrirá com o nome da empresa e o plano preenchidos. A CriaTech confere o pagamento antes de criar seu acesso.</p><a className="criaos-button" href={contact}>Abrir WhatsApp</a><p><Link href="/criaos/#planos">Voltar aos planos</Link></p></div></main>;
}
