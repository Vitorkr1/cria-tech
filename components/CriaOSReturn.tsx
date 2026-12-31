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
      const data = JSON.parse(sessionStorage.getItem(CRIAOS_INTEREST_KEY) || 'null');
      const knownPlan = CRIAOS_PLANS.some(item => item.id === data?.plan || item.name === data?.plan) || ['equipe', 'escala', 'Equipe', 'Escala'].includes(data?.plan);
      const plan = getCriaOSPlan(data?.plan);
      if (knownPlan && typeof data.company === 'string' && data.company.trim() && typeof data.email === 'string' && data.email.trim()) {
        setHasInterest(true);
        setContact(waLink(`Olá! Retornei do checkout do CriaOS. Empresa: ${data.company.slice(0,120)}. E-mail: ${data.email.slice(0,254)}. Plano: ${plan.name}. Gostaria de confirmar a situação do pagamento e solicitar a ativação.`));
      }
    } catch { /* Manual contact remains available. */ }
    setReady(true);
  }, []);

  if (!ready) return <main className="criaos-return" aria-busy="true" />;
  if (!hasInterest) return <main className="criaos-return"><div className="criaos-return-card"><span className="criaos-kicker">CONTRATAÇÃO CRIAOS</span><h1>Comece pelos planos.</h1><p>Escolha um plano para iniciar a contratação.</p><Link href="/criaos/#planos">Ver planos</Link></div></main>;
  return <main className="criaos-return"><div className="criaos-return-card"><span className="criaos-kicker">AGUARDANDO CONFERÊNCIA</span><h1>Vamos confirmar sua contratação.</h1><p>Você retornou do checkout. Essa página não confirma que o pagamento foi aprovado e não libera acesso ao sistema.</p><p>Se você concluiu o pagamento, fale com a CriaTech. Nossa equipe confere o recebimento e o plano contratado antes de criar seu acesso.</p><a className="criaos-button" href={contact}>Solicitar conferência pelo WhatsApp</a><p><Link href="/criaos/#planos">Voltar aos planos</Link></p></div></main>;
}
