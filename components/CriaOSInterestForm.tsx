'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, LockKeyhole } from 'lucide-react';
import { waLink } from '@/lib/data';
import { CRIAOS_INTEREST_KEY, CRIAOS_PLANS, getCriaOSPlan, type CriaOSPlanId } from '@/lib/criaos';

export default function CriaOSInterestForm() {
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [plan, setPlan] = useState<CriaOSPlanId>('basic');
  const [method, setMethod] = useState<'mercadopago' | 'pix'>('mercadopago');
  const [error, setError] = useState('');

  useEffect(() => {
    setPlan(getCriaOSPlan(new URLSearchParams(window.location.search).get('plano')).id);
  }, []);

  const selectedPlan = getCriaOSPlan(plan);

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalizedCompany = company.trim();
    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedCompany || !normalizedEmail) {
      setError('Informe o nome da empresa e um e-mail válido.');
      return;
    }
    setError('');
    if (method === 'pix') {
      window.location.assign(waLink(`Olá! Quero contratar o CriaOS via Pix. Empresa: ${normalizedCompany}. E-mail: ${normalizedEmail}. Plano: ${selectedPlan.name} (R$ ${selectedPlan.price}/mês). Podem me orientar sobre o pagamento?`));
      return;
    }
    // These details are only a local convenience for requesting manual activation.
    // Neither these values nor a returned checkout URL prove that payment occurred.
    try {
      const interest = JSON.stringify({ company: normalizedCompany, email: normalizedEmail, plan: selectedPlan.id, createdAt: Date.now() });
      sessionStorage.setItem(CRIAOS_INTEREST_KEY, interest);
      localStorage.setItem(CRIAOS_INTEREST_KEY, interest);
      sessionStorage.removeItem('criaos:whatsapp-opened');
    } catch { /* Payments can still be completed; manual support remains available. */ }
    window.location.assign(selectedPlan.checkout);
  }

  return <form className="criaos-interest" onSubmit={send}>
    <div><span className="criaos-kicker">CONTRATE SEU PLANO</span><h3>Vamos configurar sua empresa.</h3><p>Preencha seus dados, escolha como pagar e finalize a contratação. Depois, a CriaTech confere o pagamento e prepara o acesso da sua empresa.</p></div>
    <div className="criaos-interest-fields">
      <label>Nome da empresa<input required maxLength={120} autoComplete="organization" value={company} onChange={event => setCompany(event.target.value)} placeholder="Sua empresa" /></label>
      <label>E-mail para entrar no CriaOS<input required type="email" maxLength={254} autoComplete="email" value={email} onChange={event => setEmail(event.target.value)} placeholder="voce@empresa.com" /></label>
      <label>Plano<select value={plan} onChange={event => setPlan(getCriaOSPlan(event.target.value).id)}>{CRIAOS_PLANS.map(item => <option key={item.id} value={item.id}>{item.name} · R$ {item.price}/mês</option>)}</select></label>
      <label>Forma de pagamento<select value={method} onChange={event => setMethod(event.target.value === 'pix' ? 'pix' : 'mercadopago')}><option value="mercadopago">Mercado Pago</option><option value="pix">Pix pelo WhatsApp</option></select></label>
      {error && <p className="criaos-interest-error" role="alert">{error}</p>}
      <button type="submit">{method === 'pix' ? 'Solicitar Pix pelo WhatsApp' : `Continuar para o Mercado Pago`} <ArrowRight size={17} /></button>
    </div>
    <p className="criaos-interest-note"><LockKeyhole size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 5 }} /> O acesso só é criado após a conferência do pagamento pela CriaTech. Não pedimos senha ou dados do cartão pelo WhatsApp.</p>
  </form>;
}
