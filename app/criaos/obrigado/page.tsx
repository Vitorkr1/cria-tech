import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import CriaOSReturn from '@/components/CriaOSReturn';
import Footer from '@/components/Footer';
import '../form.css';
import '../style.css';
import './style.css';

export const metadata: Metadata = {
  icons: { icon: "/images/criaos-blue.svg", apple: "/images/criaos-blue.svg" }, title: 'Aguardando confirmação da assinatura | CriaOS', robots: { index: false, follow: false } };

export default function ThankYouPage() {
  return <div className="criaos-page"><header className="criaos-nav"><div className="criaos-wrap criaos-nav-inner"><Link href="/criaos/" className="criaos-brand"><Image src="/images/criaos-blue.svg" width={42} height={42} alt="" /><span>cria<b>OS</b></span></Link><Link href="/criaos/" className="criaos-nav-cta">Voltar ao CriaOS</Link></div></header><CriaOSReturn /><Footer /></div>;
}
