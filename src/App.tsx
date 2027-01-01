import { useEffect, useState } from 'react';
import { CidoSpotlightSection } from './components/CidoSpotlightSection';
import { ContactSection } from './components/ContactSection';
import { EngineeringSection } from './components/EngineeringSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InstitutionalSection } from './components/InstitutionalSection';
import { LegalSection } from './components/LegalSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ChapterNav, scrollToChapter } from './components/ScrollZoomStage';
import {
  COMPANY_INFO,
  PAGE_CHAPTERS,
  PORTFOLIO_PRODUCTS,
  type SoftwareProduct,
} from './data/company';
import type { ContactSubject } from './utils/contactValidation';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<SoftwareProduct | null>(null);
  const [prefilledTopic, setPrefilledTopic] = useState<{
    subject: ContactSubject;
    message: string;
  } | null>(null);

  const featuredProduct =
    PORTFOLIO_PRODUCTS.find((product) => product.featured) ?? PORTFOLIO_PRODUCTS[0];

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, '');
    if (!hash || hash === 'inicio') return;
    if (PAGE_CHAPTERS.some((chapter) => chapter.id === hash)) {
      const id = window.requestAnimationFrame(() => scrollToChapter(hash));
      return () => window.cancelAnimationFrame(id);
    }
  }, []);

  const handleRequestSupport = (product: SoftwareProduct) => {
    setPrefilledTopic({
      subject: product.id === 'braga-web-apis' ? 'parceria-projeto' : 'suporte-app',
      message: `Olá, ${COMPANY_INFO.brandName}! Gostaria de falar sobre "${product.name}".`,
    });

    scrollToChapter('contato');
  };

  return (
    <div className="min-h-screen bg-[#050911] text-slate-100">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#138A7B] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Pular para o conteúdo principal
      </a>

      <Header />
      <ChapterNav chapters={PAGE_CHAPTERS} />

      <main id="conteudo-principal">
        <HeroSection />
        <CidoSpotlightSection
          product={featuredProduct}
          onSelectProduct={(product) => setSelectedProduct(product)}
        />
        <PortfolioSection
          onSelectProduct={(product) => setSelectedProduct(product)}
          onRequestSupport={handleRequestSupport}
        />
        <EngineeringSection />
        <InstitutionalSection />
        <LegalSection />
        <ContactSection prefilledTopic={prefilledTopic} />
      </main>

      <Footer />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onRequestSupport={handleRequestSupport}
      />
    </div>
  );
}
