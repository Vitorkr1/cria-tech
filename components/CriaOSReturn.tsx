import Link from 'next/link';
import { waLink } from '@/lib/data';

export default function CriaOSReturn() {
  return <main className="criaos-return"><div className="criaos-return-card"><span className="criaos-kicker">CONSULTA DE PAGAMENTO</span><h1>Pagamento não verificado</h1><p>Esta página não confirma nenhuma compra. Se você já pagou, fale com a CriaTech para verificar a transação antes da ativação.</p><a className="criaos-button" href={waLink('Olá! Gostaria de consultar a situação do meu pagamento do CriaOS.')}>Consultar pelo WhatsApp</a><p><Link href="/criaos/#planos">Voltar aos planos</Link></p></div></main>;
}
