import { COMPANY_INFO } from '../data/company';

export function Footer() {
  return (
    <footer className="bg-[#050911] text-slate-300">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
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
            <div>
              <p className="font-display text-base font-bold tracking-tight text-white">
                {COMPANY_INFO.brandName}
              </p>
              <p className="text-xs text-slate-400">Android nativo &amp; sistemas web</p>
            </div>
          </div>

          <nav aria-label="Links do rodapé" className="flex flex-wrap gap-x-7 gap-y-3 text-sm">
            <a href="#destaque" className="text-slate-300 transition-colors hover:text-white">
              Cido
            </a>
            <a href="#portfolio" className="text-slate-300 transition-colors hover:text-white">
              Portfólio
            </a>
            <a href="#engenharia" className="text-slate-300 transition-colors hover:text-white">
              Engenharia
            </a>
            <a href="#institucional" className="text-slate-300 transition-colors hover:text-white">
              Institucional
            </a>
            <a href="#privacidade" className="text-slate-300 transition-colors hover:text-white">
              Privacidade
            </a>
            <a
              href={COMPANY_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 transition-colors hover:text-white"
            >
              GitHub
            </a>
          </nav>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.brandName}.
          </p>
          <p className="font-mono tabular-nums">CNPJ {COMPANY_INFO.cnpj}</p>
        </div>
      </div>
    </footer>
  );
}
