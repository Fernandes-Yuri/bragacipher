import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';

interface NavLinkItem {
  href: string;
  label: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { href: '#portfolio', label: 'Portfólio' },
  { href: '#engenharia', label: 'Engenharia' },
  { href: '#institucional', label: 'Institucional' },
  { href: '#privacidade', label: 'Privacidade' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-slate-200/80 bg-[#F8FAFC]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-6">
        <a
          href="#inicio"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-lg font-bold tracking-tight text-[#0B1422] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#138A7B]"
        >
          <img
            src={COMPANY_INFO.logoSrc}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="h-8 w-8 rounded-md object-cover"
          />
          <span>{COMPANY_INFO.brandName}</span>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-slate-600 underline-offset-4 transition-colors duration-150 hover:text-[#0B1422] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#138A7B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#contato"
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-[#0B1422] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#138A7B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#138A7B] md:inline-flex"
          >
            Falar com a equipe
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0B1422] transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#138A7B] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navegação móvel"
          className="border-b border-slate-200 bg-white px-6 py-4 shadow-sm md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-11 items-center rounded-md px-2 text-base font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#0B1422]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contato"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 inline-flex min-h-11 items-center justify-center rounded-lg bg-[#0B1422] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#138A7B]"
            >
              Falar com a equipe
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
