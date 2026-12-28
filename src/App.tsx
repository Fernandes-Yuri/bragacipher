import { useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { EngineeringSection } from './components/EngineeringSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InstitutionalSection } from './components/InstitutionalSection';
import { LegalSection } from './components/LegalSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import type { SoftwareProduct } from './data/company';
import type { ContactSubject } from './utils/contactValidation';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<SoftwareProduct | null>(null);
  const [prefilledTopic, setPrefilledTopic] = useState<{
    subject: ContactSubject;
    message: string;
  } | null>(null);

  const handleRequestSupport = (product: SoftwareProduct) => {
    setPrefilledTopic({
      subject: product.id === 'braga-web-apis' ? 'parceria-projeto' : 'suporte-app',
      message: `Olá, Braga Tech! Gostaria de falar sobre "${product.name}".`,
    });

    const contactElement = document.getElementById('contato');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0B1422]">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#0B1422] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Pular para o conteúdo principal
      </a>

      <Header />

      <main id="conteudo-principal">
        <HeroSection />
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
