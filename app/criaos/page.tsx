import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, CalendarDays, ClipboardList, FileText, MapPin, Package, Users, Wallet } from 'lucide-react';
import Footer from '@/components/Footer';
import CriaOSInterestForm from '@/components/CriaOSInterestForm';
import { waLink } from '@/lib/data';
import './style.css';
import './form.css';
import './demo.css';

export const metadata: Metadata = {
  icons: { icon: "/images/criaos-blue.svg", apple: "/images/criaos-blue.svg" },
  title: 'CriaOS | Gestão de ordens de serviço para equipes técnicas | CriaTech',
  description: 'Organize clientes, ordens de serviço, rotas, orçamentos, estoque e financeiro em um só lugar. Conheça os planos CriaOS.',
  alternates: { canonical: '/criaos/' },
};

const features = [
  { icon: ClipboardList, title: 'Ordens de serviço', text: 'Do chamado ao serviço concluído, com status, pendências, fotos e histórico.' },
  { icon: CalendarDays, title: 'Agenda da equipe', text: 'Organize visitas e acompanhe os próximos atendimentos.' },
  { icon: MapPin, title: 'Rotas em atendimento', text: 'Acompanhe a rota iniciada pelo técnico no aplicativo Android.' },
  { icon: FileText, title: 'Orçamentos', text: 'Monte propostas com itens, valores calculados e PDF para compartilhar.' },
  { icon: Package, title: 'Estoque', text: 'Cadastre produtos e registre o uso de materiais na OS com baixa de saldo.' },
  { icon: Wallet, title: 'Financeiro', text: 'Visualize lançamentos e mantenha a operação em ordem.' },
];

const plans = [
  { name: 'Equipe', price: '90', people: 'Até 5 técnicos', featured: false },
  { name: 'Escala', price: '180', people: 'Técnicos ilimitados', featured: true },
];

export default function CriaOSPage() {
  return <div className="criaos-page">
    <header className="criaos-nav"><div className="criaos-wrap criaos-nav-inner">
      <Link href="/criaos/" className="criaos-brand" aria-label="CriaOS, página inicial"><Image src="/images/criaos-blue.svg" width={42} height={42} alt="" /><span>cria<b>OS</b></span></Link>
      <nav aria-label="Navegação da página"><a href="#funcionalidades">Funcionalidades</a><a href="#planos">Planos</a><a href="#duvidas">Dúvidas</a></nav>
      <a className="criaos-nav-cta" href="#planos">Conhecer os planos</a>
      <details className="criaos-mobile-menu"><summary aria-label="Menu de navegação">☰ <span>Menu</span></summary><nav aria-label="Navegação móvel"><a href="#funcionalidades">Funcionalidades</a><a href="#planos">Planos</a><a href="#duvidas">Dúvidas</a><a href="https://finpilot-ai.online/login">Já tenho acesso</a></nav></details>
    </div></header>

    <main>
      <section className="criaos-hero"><div className="criaos-wrap criaos-hero-grid">
        <div className="criaos-hero-copy"><span className="criaos-eyebrow">CriaTech apresenta · CriaOS</span><h1>A operação em campo, <em>sob controle.</em></h1><p>Clientes, equipe técnica, ordens de serviço e financeiro conectados em um sistema pensado para quem resolve problemas todos os dias.</p><div className="criaos-hero-actions"><a className="criaos-button" href="#planos">Ver planos</a><a className="criaos-text-link" href="https://finpilot-ai.online/login" target="_blank" rel="noopener noreferrer">Já tenho acesso <ArrowUpRight size={18} /></a></div><div className="criaos-hero-proof"><span><ClipboardList size={17} /> OS e atendimentos</span><span><MapPin size={17} /> Rotas da equipe</span><span><Package size={17} /> Estoque integrado</span></div></div>
        <div className="criaos-visual"><div className="criaos-visual-top"><span className="criaos-led" /> VISÃO DA OPERAÇÃO <span>CRIAOS</span></div><div className="criaos-demo" role="img" aria-label="Ilustração do painel CriaOS com ordens de serviço, agenda e equipe em rota"><div className="criaos-demo-side"><strong className="criaos-demo-brand"><Image src="/images/criaos-blue.svg" width={22} height={22} alt="" /> criaOS</strong><span>Painel</span><span>Clientes</span><span>Ordens de serviço</span><span>Agenda</span><span>Estoque</span></div><div className="criaos-demo-main"><div className="criaos-demo-heading"><span>Visão geral</span><small>Operação de hoje</small></div><div className="criaos-demo-cards"><div><small>OS abertas</small><strong>12</strong></div><div><small>Na agenda</small><strong>05</strong></div><div><small>Em rota</small><strong>03</strong></div></div><div className="criaos-demo-list"><strong>Atendimentos recentes</strong><span>Instalação elétrica <b>Em andamento</b></span><span>Manutenção preventiva <b>Agendada</b></span><span>Revisão de equipamentos <b>Concluída</b></span></div></div></div><div className="criaos-visual-caption"><strong>Menos planilhas. Mais clareza.</strong><span>Ilustração do fluxo operacional do CriaOS.</span></div></div>
      </div></section>

      <section id="funcionalidades" className="criaos-features"><div className="criaos-wrap"><div className="criaos-section-head"><span className="criaos-kicker">O QUE VOCÊ GANHA</span><h2>O trabalho flui melhor quando tudo se encontra.</h2><p>Da primeira solicitação ao atendimento finalizado, as informações ficam acessíveis para quem precisa agir.</p></div><div className="criaos-feature-grid">{features.map(({ icon: Icon, title, text }) => <article key={title} className="criaos-feature"><span className="criaos-feature-icon"><Icon size={23} strokeWidth={1.8} /></span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

      <section className="criaos-flow"><div className="criaos-wrap criaos-flow-inner"><div><span className="criaos-kicker">NA PRÁTICA</span><h2>Do chamado à entrega, sem perder o histórico.</h2></div><div className="criaos-steps"><div><span>01</span><strong>Registre</strong><p>Cadastre o cliente, abra a OS e atribua o técnico.</p></div><div><span>02</span><strong>Acompanhe</strong><p>Veja a agenda, o andamento e os materiais usados.</p></div><div><span>03</span><strong>Conclua</strong><p>Guarde o serviço realizado e as pendências para o próximo passo.</p></div></div></div></section>

      <section id="planos" className="criaos-pricing"><div className="criaos-wrap"><div className="criaos-section-head"><span className="criaos-kicker">PLANOS</span><h2>Um plano para o tamanho da sua equipe.</h2><p>Valores mensais em reais. Pague pelo Mercado Pago ou solicite Pix pelo WhatsApp. A ativação é confirmada pela equipe CriaTech.</p></div><div className="criaos-plan-grid">{plans.map(plan => <article key={plan.name} className={`criaos-plan ${plan.featured ? 'criaos-plan-featured' : ''}`}><span className="criaos-plan-name">{plan.name}</span><div className="criaos-price"><span>R$</span><strong>{plan.price}</strong><span>/mês</span></div><p className="criaos-plan-people"><Users size={19} /> {plan.people}</p><ul><li>Ordens de serviço e histórico</li><li>Agenda e acompanhamento de rotas</li><li>Orçamentos, estoque e financeiro</li><li>Aplicativo Android para técnicos</li></ul><a href={`/criaos/?plano=${plan.name === 'Escala' ? 'escala' : 'equipe'}#contratar`} className="criaos-plan-button">Escolher plano</a></article>)}</div><div id="contratar"><CriaOSInterestForm /></div><a className="criaos-pix-link" href={waLink('Olá! Quero saber como contratar o CriaOS via Pix.')} target="_blank" rel="noopener noreferrer">Prefere Pix? Fale com a CriaTech pelo WhatsApp</a><p className="criaos-pricing-note">O acesso ao sistema é criado após a conferência do pagamento. Os planos são mensais. Para Pix, combine o pagamento com nossa equipe.</p></div></section>

      <section id="duvidas" className="criaos-close"><div className="criaos-wrap criaos-close-inner"><div><span className="criaos-kicker">VAMOS CONVERSAR?</span><h2>Sua operação tem seu jeito. O sistema acompanha.</h2><p>Conte para a gente como sua equipe trabalha e veja como o CriaOS pode ajudar.</p></div><a className="criaos-button" href={waLink('Olá! Quero conhecer o CriaOS e conversar sobre a minha equipe.')} target="_blank" rel="noopener noreferrer">Falar com a CriaTech</a></div></section>
    </main><Footer />
  </div>;
}
