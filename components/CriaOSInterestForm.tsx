'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { waLink } from '@/lib/data';

const checkoutLinks = { Equipe: 'https://mpago.la/137JU8o', Escala: 'https://mpago.la/13xY4EL' } as const;

export default function CriaOSInterestForm() {
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [plan, setPlan] = useState('Equipe');
  const [method, setMethod] = useState('mercadopago');

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('plano') === 'escala') setPlan('Escala');
  }, []);

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (method === 'pix') {
      window.location.assign(waLink(`Olá! Quero contratar o CriaOS via Pix. Empresa: ${company.trim()}. E-mail: ${email.trim()}. Plano: ${plan} (${plan === 'Equipe' ? 'R$ 90/mês' : 'R$ 180/mês'}). Podem me orientar sobre o pagamento?`));
      return;
    }
    sessionStorage.setItem('criaos:interesse', JSON.stringify({ company: company.trim(), email: email.trim().toLowerCase(), plan }));
    window.location.assign(checkoutLinks[plan as keyof typeof checkoutLinks]);
  }

  return <form className="criaos-interest" onSubmit={send}>
    <div><span className="criaos-kicker">COMECE POR AQUI</span><h3>Vamos configurar sua empresa.</h3><p>Escolha o plano e informe seu e-mail. Escolha Mercado Pago ou solicite o pagamento via Pix pelo WhatsApp. Depois, avise a CriaTech para confirmar e ativar seu acesso.</p></div>
    <div className="criaos-interest-fields">
      <label>Nome da empresa<input required maxLength={120} autoComplete="organization" value={company} onChange={event => setCompany(event.target.value)} placeholder="Sua empresa" /></label>
      <label>E-mail para entrar no CriaOS<input required type="email" maxLength={254} autoComplete="email" value={email} onChange={event => setEmail(event.target.value)} placeholder="voce@empresa.com" /></label>
      <label>Plano<select value={plan} onChange={event => setPlan(event.target.value)}><option value="Equipe">Equipe · R$ 90/mês</option><option value="Escala">Escala · R$ 180/mês</option></select></label>
      <label>Forma de pagamento<select value={method} onChange={event => setMethod(event.target.value)}><option value="mercadopago">Mercado Pago</option><option value="pix">Pix pelo WhatsApp</option></select></label>
      <button type="submit">{method === 'pix' ? 'Solicitar Pix pelo WhatsApp' : 'Ir para o pagamento'}</button>
    </div>
    <p className="criaos-interest-note">Sua senha será definida por um canal seguro após a ativação. Nunca pedimos senha pelo WhatsApp.</p>
  </form>;
}
