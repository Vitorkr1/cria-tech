import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import ParticlesBackground from '@/components/ParticlesBackground';
import CustomCursor from '@/components/CustomCursor';
import ScrollProgress from '@/components/ScrollProgress';
import FloatingWhatsapp from '@/components/FloatingWhatsapp';
import BackToTop from '@/components/BackToTop';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-inter',
  display: 'swap',
});

const SITE_URL = 'https://criatech.online';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Criação de Sites, Sistemas e Chatbots | CriaTech',
  description:
    'Criação de sites profissionais, landing pages, sistemas sob medida, chatbots e gestão de mídias sociais. A CriaTech atende empresas em todo o Brasil.',
  keywords: [
    'criação de sites',
    'landing pages',
    'criação de landing pages',
    'chatbot para empresas',
    'desenvolvimento de sistemas',
    'gestão de mídias sociais',
    'automação para empresas',
    'sistema de agendamento',
    'sistema de gestão',
    'barbearia',
    'oficina',
    'design de sites',
    'CriaTech',
  ],
  authors: [{ name: 'CriaTech' }],
  robots: { index: true, follow: true },
  icons: { icon: '/images/logo-icon.png', apple: '/images/logo-icon.png' },
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'CriaTech',
    title: 'Criação de Sites, Sistemas e Chatbots | CriaTech',
    description:
      'Criação de sites, landing pages, sistemas de gestão, chatbots, automações e serviços de mídias sociais para empresas.',
    images: ['/images/logo.png'],
    url: SITE_URL,
    locale: 'pt_BR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Criação de Sites, Sistemas e Chatbots | CriaTech',
    description: 'Sites profissionais, sistemas de gestão, landing pages, chatbots e mídias sociais para empresas.',
    images: ['/images/logo.png'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'CriaTech',
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo.png`,
  image: `${SITE_URL}/images/logo.png`,
  description:
    'Criação de sites profissionais, landing pages, sistemas de gestão, chatbots, automações e gestão de mídias sociais para empresas em todo o Brasil.',
  areaServed: 'BR',
  founder: [
    { '@type': 'Person', name: 'Vitor Guilherme' },
    { '@type': 'Person', name: 'Lucas Moreira' },
  ],
  sameAs: ['https://www.instagram.com/criatech.web/'],
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+55-81-99674-4143',
    contactType: 'customer service',
    areaServed: 'BR',
    availableLanguage: 'Portuguese',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-white text-brand-ink overflow-x-hidden">
        <ScrollProgress />
        <CustomCursor />
        <ParticlesBackground />
        {children}
        <FloatingWhatsapp />
        <BackToTop />
      </body>
    </html>
  );
}
