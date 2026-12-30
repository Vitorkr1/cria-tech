'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { waLink } from '@/lib/data';

const fallback = waLink('Olá! Gostaria de confirmar meu pagamento do CriaOS e solicitar a ativação.');

export default function CriaOSReturn() {
  const [contact, setContact] = useState(fallback);
  useEffect(() => {
    let url = fallback;
    let hasCheckout = false;
    try {
      const data = JSON.parse(sessionStorage.getItem('criaos:interesse') || 'null');
      if (data && typeof data.company === 'string' && typeof data.email === 'string' && ['Equipe', 'Escala'].includes(data.plan)) {
        hasCheckout = true;
        url = waLink(`Olá! Retornei do checkout do CriaOS. Empresa: ${data.company.slice(0,120)}. E-mail: ${data.email.slice(0,254)}. Plano: ${data.plan}. Gostaria de confirmar o pagamento e solicitar a ativação.`);
      }
    } catch { /* Manual contact remains available. */ }
    setContact(url);
    if (!hasCheckout) return;
    const timer = window.setTimeout(() => window.location.assign(url), 1800);
    return () => window.clearTimeout(timer);
  }, []);

  return <main className="criaos-return"><div className="criaos-return-card"><span className="criaos-kicker">PRÓXIMA ETAPA</span><h1>Obrigado por escolher o CriaOS!</h1><p>Entre em contato com a CriaTech pelo WhatsApp para confirmarmos seu pagamento e configurarmos o acesso da sua empresa.</p><a className="criaos-button" href={contact}>Continuar pelo WhatsApp</a><p>A ativação será realizada após a conferência do pagamento.</p><p><Link href="/criaos/#planos">Voltar aos planos</Link></p></div></main>;
}
