'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { waLink } from '@/lib/data';

const checkoutLinks = { Equipe: 'https://mpago.la/137JU8o', Escala: 'https://mpago.la/13xY4EL' } as const;

export default function CriaOSInterestForm() {
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [plan, setPlan] = useState('Equipe');

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('plano') === 'escala') setPlan('Escala');
  }, []);

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    sessionStorage.setItem('criaos:interesse', JSON.stringify({ company: company.trim(), email: email.trim().toLowerCase(), plan }));
    window.location.assign(checkoutLinks[plan as keyof typeof checkoutLinks]);
  }

  return <form className="criaos-interest" onSubmit={send}>
    <div><span className="criaos-kicker">COMECE POR AQUI</span><h3>Vamos configurar sua empresa.</h3><p>Escolha o plano e informe seu e-mail. O pagamento será feito no Mercado Pago. Depois, avise a CriaTech para confirmar e ativar seu acesso.</p></div>
    <div className="criaos-interest-fields">
      <label>Nome da empresa<input required maxLength={120} autoComplete="organization" value={company} onChange={event => setCompany(event.target.value)} placeholder="Sua empresa" /></label>
      <label>E-mail para entrar no CriaOS<input required type="email" maxLength={254} autoComplete="email" value={email} onChange={event => setEmail(event.target.value)} placeholder="voce@empresa.com" /></label>
      <label>Plano<select value={plan} onChange={event => setPlan(event.target.value)}><option value="Equipe">Equipe · R$ 90/mês</option><option value="Escala">Escala · R$ 180/mês</option></select></label>
      <button type="submit">Ir para o pagamento</button>
    </div>
    <p className="criaos-interest-note">Sua senha será definida por um canal seguro após a ativação. Nunca pedimos senha pelo WhatsApp.</p>
  </form>;
}
