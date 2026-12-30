import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowDown, ArrowRight, ArrowUpRight, CalendarDays, Check, CheckCircle2,
  ChevronDown, ClipboardList, FileText, LayoutDashboard, MapPin,
  Menu, Package, ShieldCheck, Smartphone, Users, Wallet,
} from 'lucide-react';
import Footer from '@/components/Footer';
import CriaOSInterestForm from '@/components/CriaOSInterestForm';
import { waLink } from '@/lib/data';
import { CRIAOS_LOGIN, CRIAOS_PLANS } from '@/lib/criaos';
import './style.css';
import './form.css';
import './demo.css';

export const metadata: Metadata = {
  icons: { icon: '/images/criaos-blue.svg', apple: '/images/criaos-blue.svg' },
  title: 'CriaOS | Sistema de ordens de serviço para sua empresa',
  description: 'Gerencie ordens de serviço, clientes, técnicos, agenda, rotas, estoque e financeiro em um só lugar. Conheça os planos do CriaOS.',
  alternates: { canonical: '/criaos/' },
  openGraph: { title: 'CriaOS | Sistema de ordens de serviço', description: 'Sua equipe conectada. Seus serviços sob controle.', url: 'https://criatech.online/criaos/' },
};

const features = [
  { icon: ClipboardList, title: 'Ordens de serviço', text: 'Abra chamados, atribua responsáveis e acompanhe cada etapa, com fotos e histórico.' },
  { icon: CalendarDays, title: 'Agenda inteligente', text: 'Organize as visitas da equipe e visualize os próximos atendimentos em um lugar.' },
  { icon: MapPin, title: 'Equipe em campo', text: 'Acompanhe a rota que o técnico inicia pelo aplicativo Android.' },
  { icon: FileText, title: 'Orçamentos profissionais', text: 'Monte propostas com itens e valores calculados e compartilhe o PDF.' },
  { icon: Package, title: 'Estoque integrado', text: 'Registre o uso de materiais na OS e acompanhe as baixas do estoque.' },
  { icon: Wallet, title: 'Controle financeiro', text: 'Organize seus lançamentos e tenha uma visão mais clara das movimentações.' },
];

const steps = [
  { number: '01', title: 'Receba o chamado', text: 'Cadastre o cliente, descreva o serviço e defina o responsável.', icon: ClipboardList },
  { number: '02', title: 'Acompanhe a execução', text: 'Consulte a agenda, o andamento da OS e os materiais utilizados.', icon: Smartphone },
  { number: '03', title: 'Conclua com controle', text: 'Registre o atendimento e mantenha o histórico organizado.', icon: CheckCircle2 },
];
const faq = [
  { question: 'Para quais empresas o CriaOS é indicado?', answer: 'Empresas de segurança eletrônica, energia solar, elétrica, climatização, manutenção e outras equipes que realizam atendimentos técnicos.' },
  { question: 'O técnico consegue usar o sistema pelo celular?', answer: 'Sim. O CriaOS tem aplicativo Android para técnicos, além do painel web para a gestão da empresa.' },
  { question: 'Qual é a diferença entre os planos?', answer: 'Os dois incluem os recursos de gestão apresentados. Equipe atende até cinco técnicos; Escala permite técnicos ilimitados.' },
  { question: 'Quando meu acesso será liberado?', answer: 'A CriaTech verifica o pagamento recebido no Mercado Pago ou via Pix, confirma o plano e cria o acesso da empresa. O retorno do checkout não libera o sistema automaticamente.' },
  { question: 'Como é feito o pagamento?', answer: 'Selecione o plano e prossiga para o checkout do Mercado Pago ou solicite Pix pelo WhatsApp. A contratação é mensal. Em caso de dúvida, nossa equipe pode orientar você.' },
];
const navLinks = [{ href: '#funcionalidades', label: 'Recursos' }, { href: '#como-funciona', label: 'Como funciona' }, { href: '#planos', label: 'Planos' }, { href: '#duvidas', label: 'Dúvidas' }];

function DashboardPreview() {
  return <div className="criaos-preview-area">
    <div className="criaos-preview-glow" aria-hidden="true" />
    <div className="criaos-visual" role="img" aria-label="Prévia ilustrativa do painel CriaOS com indicadores fictícios de ordens de serviço e agenda">
      <div className="criaos-visual-top"><div className="criaos-window-dots"><i /><i /><i /></div><span>Painel CriaOS</span><span className="criaos-preview-badge">Prévia ilustrativa</span></div>
      <div className="criaos-demo">
        <aside className="criaos-demo-side" aria-hidden="true">
          <strong className="criaos-demo-brand"><Image src="/images/criaos-blue.svg" width={25} height={25} alt="" /> criaOS</strong>
          <span className="active"><LayoutDashboard size={14} /> Visão geral</span><span><ClipboardList size={14} /> Ordens de serviço</span><span><Users size={14} /> Clientes</span><span><CalendarDays size={14} /> Agenda</span><span><Package size={14} /> Estoque</span><span><Wallet size={14} /> Financeiro</span>
        </aside>
        <div className="criaos-demo-main" aria-hidden="true">
          <div className="criaos-demo-heading"><div><small>PAINEL DE OPERAÇÕES</small><strong>Visão geral</strong></div><span><CalendarDays size={12} /> Hoje</span></div>
          <div className="criaos-demo-cards">
            <div><span><ClipboardList size={14} /> OS abertas</span><strong>12</strong><small>Em execução</small></div>
            <div><span><CalendarDays size={14} /> Agendadas</span><strong>05</strong><small>Próximas visitas</small></div>
            <div><span><MapPin size={14} /> Em rota</span><strong>03</strong><small>Equipe de campo</small></div>
          </div>
          <div className="criaos-demo-list"><div className="criaos-demo-list-head"><strong>Ordens de serviço</strong><span>Hoje</span></div>
            {[['#1042', 'Instalação de câmeras', 'Em andamento', 'working'], ['#1043', 'Manutenção preventiva', 'Agendada', 'scheduled'], ['#1044', 'Revisão de equipamento', 'Concluída', 'done']].map(([id, title, state, type]) => <div className="criaos-demo-row" key={id}><div><small>{id}</small><b>{title}</b></div><span className={`criaos-status ${type}`}>{state}</span></div>)}
          </div>
          <div className="criaos-demo-bottom"><span><CheckCircle2 size={13} /> Acompanhe tudo em um painel</span><ArrowUpRight size={15} /></div>
        </div>
      </div>
    </div>
    <div className="criaos-float-card" aria-hidden="true"><span><CheckCircle2 size={22} /></span><div><strong>Serviço concluído</strong><small>Histórico registrado na OS</small></div></div>
    <p className="criaos-visual-caption">Uma visão integrada da operação. <span>Dados de demonstração.</span></p>
  </div>;
}

export default function CriaOSPage() {
  return <div className="criaos-page">
    <header className="criaos-nav"><div className="criaos-wrap criaos-nav-inner">
      <Link href="/criaos/" className="criaos-brand" aria-label="CriaOS, início"><Image src="/images/criaos-blue.svg" width={46} height={46} alt="" /><span>cria<b>OS</b><small>by CriaTech</small></span></Link>
      <nav aria-label="Navegação da página">{navLinks.map(link => <a href={link.href} key={link.href}>{link.label}</a>)}</nav>
      <div className="criaos-nav-actions"><a className="criaos-text-link" href={CRIAOS_LOGIN}>Entrar <ArrowUpRight size={15} /></a><a className="criaos-nav-cta" href="#planos">Contratar <ArrowRight size={15} /></a></div>
      <details className="criaos-mobile-menu"><summary aria-label="Menu de navegação"><Menu size={22} /> Menu</summary><nav aria-label="Navegação móvel">{navLinks.map(link => <a href={link.href} key={link.href}>{link.label}</a>)}<a href={CRIAOS_LOGIN}>Já tenho acesso</a></nav></details>
    </div></header>
    <main>
      <section className="criaos-hero"><div className="criaos-wrap criaos-hero-grid">
        <div className="criaos-hero-copy"><span className="criaos-eyebrow"><span className="criaos-eyebrow-dot" /> GESTÃO DE SERVIÇOS TÉCNICOS</span>
          <h1>Sistema de ordens de serviço <em>para sua empresa.</em></h1>
          <p>Chega de planilhas, papéis soltos e informações espalhadas. Organize sua equipe, acompanhe os atendimentos e tenha o controle da operação em um único sistema.</p>
          <div className="criaos-hero-actions"><a className="criaos-button" href="#planos">Conhecer os planos <ArrowRight size={19} /></a><a className="criaos-secondary" href="#funcionalidades">Ver o que o sistema faz <ArrowDown size={17} /></a></div>
          <div className="criaos-hero-proof"><span><Check size={15} /> Painel web</span><span><Check size={15} /> Aplicativo Android</span><span><Check size={15} /> Gestão centralizada</span></div>
        </div><DashboardPreview />
      </div></section>
      <section className="criaos-segments"><div className="criaos-wrap criaos-segments-inner"><p>Feito para quem <strong>presta serviços.</strong></p><div><span>Segurança eletrônica</span><span>Energia solar</span><span>Climatização</span><span>Elétrica e manutenção</span></div></div></section>
      <section id="funcionalidades" className="criaos-features"><div className="criaos-wrap"><div className="criaos-section-head"><span className="criaos-kicker">UMA OPERAÇÃO CONECTADA</span><h2>Mais organização.<br /><em>Menos retrabalho.</em></h2><p>Os recursos de gestão que sua empresa precisa para acompanhar serviços, pessoas e resultados.</p></div><div className="criaos-feature-grid">{features.map(({ icon: Icon, title, text }) => <article key={title} className="criaos-feature"><span className="criaos-feature-icon"><Icon size={25} strokeWidth={1.8} /></span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section id="como-funciona" className="criaos-flow"><div className="criaos-wrap criaos-flow-inner"><div className="criaos-flow-title"><span className="criaos-kicker">DO CHAMADO À ENTREGA</span><h2>Um fluxo de trabalho. <em>Tudo no lugar.</em></h2><p>Da abertura da OS à conclusão, a informação acompanha sua equipe.</p></div><div className="criaos-steps">{steps.map(({ number, title, text, icon: Icon }) => <article key={number}><div className="criaos-step-icon"><Icon size={23} /><span>{number}</span></div><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section id="planos" className="criaos-pricing"><div className="criaos-wrap"><div className="criaos-section-head"><span className="criaos-kicker">PLANOS MENSAIS</span><h2>Escolha o plano certo <em>para sua equipe.</em></h2><p>O mesmo conjunto de ferramentas, com a capacidade ideal para sua empresa.</p></div><div className="criaos-plan-grid">{CRIAOS_PLANS.map(plan => <article key={plan.id} className={`criaos-plan ${plan.featured ? 'criaos-plan-featured' : ''}`}><div className="criaos-plan-top"><span className="criaos-plan-name">{plan.name}</span>{plan.featured && <span className="criaos-plan-badge">PARA CRESCER</span>}</div><p className="criaos-plan-description">{plan.description}</p><div className="criaos-price"><span>R$</span><strong>{plan.price}</strong><span>/mês</span></div><p className="criaos-plan-people"><Users size={19} /> {plan.people}</p><ul>{['Ordens de serviço, clientes e histórico', 'Agenda e acompanhamento de rotas', 'Orçamentos, estoque e financeiro', 'Aplicativo Android para técnicos'].map(item => <li key={item}><CheckCircle2 size={18} />{item}</li>)}</ul><a href={`/criaos/?plano=${plan.id}#contratar`} className="criaos-plan-button">Escolher {plan.name} <ArrowRight size={18} /></a></article>)}</div>
        <div className="criaos-payment-trust"><ShieldCheck size={25} /><div><strong>Pagamento e ativação</strong><p>Checkout pelo Mercado Pago ou Pix com a CriaTech. O acesso é criado pela equipe após conferir o pagamento recebido.</p></div></div>
        <div id="contratar"><CriaOSInterestForm /></div>
      </div></section>
      <section id="duvidas" className="criaos-faq"><div className="criaos-wrap criaos-faq-grid"><div><span className="criaos-kicker">PERGUNTAS FREQUENTES</span><h2>Quer saber mais?</h2><p>Conheça o CriaOS antes de contratar.</p></div><div className="criaos-faq-list">{faq.map(item => <details key={item.question}><summary>{item.question}<ChevronDown size={19} /></summary><p>{item.answer}</p></details>)}</div></div></section>
      <section className="criaos-close"><div className="criaos-wrap criaos-close-inner"><div><span className="criaos-kicker">O PRÓXIMO PASSO DA SUA EMPRESA</span><h2>Seu serviço merece uma gestão profissional.</h2><p>Fale com a CriaTech e descubra como o CriaOS pode ajudar sua equipe.</p></div><a className="criaos-button" href={waLink('Olá! Quero conhecer o CriaOS e conversar sobre a minha equipe.')} target="_blank" rel="noopener noreferrer">Conversar com a CriaTech <ArrowUpRight size={19} /></a></div></section>
    </main><Footer />
  </div>;
}
