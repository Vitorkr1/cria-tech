'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { waLink } from '@/lib/data';

type Interest = { company: string; email: string; plan: string };

function message(data: Interest) {
  const value = data.plan === 'Equipe' ? 'R$ 90/mês' : data.plan === 'Escala' ? 'R$ 180/mês' : 'a confirmar';
  return `Olá! Voltei do checkout do CriaOS no Mercado Pago. Por favor, confirmem o pagamento e a ativação. Empresa: ${data.company}. Plano: ${data.plan} (${value}). E-mail desejado para login: ${data.email}.`;
}

export default function CriaOSReturn() {
  const [data, setData] = useState<Interest>({ company: '', email: '', plan: 'Equipe' });
  const [automatic, setAutomatic] = useState(false);

  useEffect(() => {
    const saved = sessionStorage.getItem('criaos:interesse');
    if (!saved) return;
    try {
      const parsed = JSON.parse(saved) as Interest;
      if (!parsed.company || !parsed.email || !['Equipe', 'Escala'].includes(parsed.plan)) return;
      setData(parsed);
      setAutomatic(true);
      const timer = window.setTimeout(() => window.location.assign(waLink(message(parsed))), 1200);
      return () => window.clearTimeout(timer);
    } catch { return; }
  }, []);

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    window.location.assign(waLink(message(data)));
  }

  return <main className="criaos-return"><div className="criaos-return-card"><span className="criaos-kicker">CONTRATAÇÃO CRIAOS</span><h1>Estamos quase lá.</h1><p>O Mercado Pago cuida da cobrança. A CriaTech confere a situação do pagamento antes de liberar seu acesso. Avise nossa equipe pelo WhatsApp com os dados abaixo.</p><form onSubmit={send}><label>Empresa<input required maxLength={120} value={data.company} onChange={event => setData({ ...data, company: event.target.value })} /></label><label>E-mail para login<input required type="email" maxLength={254} value={data.email} onChange={event => setData({ ...data, email: event.target.value })} /></label><label>Plano<select value={data.plan} onChange={event => setData({ ...data, plan: event.target.value })}><option value="Equipe">Equipe · R$ 90/mês</option><option value="Escala">Escala · R$ 180/mês</option></select></label><button type="submit">Abrir WhatsApp</button></form>{automatic && <small>O WhatsApp será aberto automaticamente. Se não abrir, use o botão acima.</small>}<p className="criaos-return-warning">Não envie senha ou dados de cartão por mensagem. Sua senha será definida depois, em um fluxo seguro.</p></div></main>;
}
