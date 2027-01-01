import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import { ScrollProgressBar, scrollToChapter } from './ScrollZoomStage';

interface NavLinkItem {
  id: string;
  label: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { id: 'destaque', label: 'Cido' },
  { id: 'portfolio', label: 'Portfólio' },
  { id: 'engenharia', label: 'Engenharia' },
  { id: 'institucional', label: 'Institucional' },
  { id: 'privacidade', label: 'Privacidade' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-white/10 bg-[#050911]/85 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-6">
        <a
          href="#inicio"
          onClick={(event) => scrollToChapter('inicio', event)}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-lg font-bold tracking-tight text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2DD4BF]"
        >
          <picture>
            <source srcSet={COMPANY_INFO.logoSrc} type="image/webp" />
            <img
              src={COMPANY_INFO.logoFallbackSrc}
              alt=""
              aria-hidden="true"
              width={32}
              height={32}
              className="h-8 w-8 rounded-lg object-cover ring-1 ring-white/15"
            />
          </picture>
          <span>{COMPANY_INFO.brandName}</span>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(event) => scrollToChapter(link.id, event)}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-slate-300 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2DD4BF]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#contato"
            onClick={(event) => scrollToChapter('contato', event)}
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-[#138A7B] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0E6F63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF] md:inline-flex"
          >
            Contato
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <ScrollProgressBar />

      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navegação móvel"
          className="border-b border-white/10 bg-[#080F1D] px-6 py-4 shadow-xl md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(event) => {
                  setMobileMenuOpen(false);
                  scrollToChapter(link.id, event);
                }}
                className="flex min-h-11 items-center rounded-md px-2 text-base font-medium text-slate-200 transition-colors hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contato"
              onClick={(event) => {
                setMobileMenuOpen(false);
                scrollToChapter('contato', event);
              }}
              className="mt-2 inline-flex min-h-11 items-center justify-center rounded-lg bg-[#138A7B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0E6F63]"
            >
              Contato
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
