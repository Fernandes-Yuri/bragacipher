import { COMPANY_INFO } from '../data/company';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#0B1422] text-slate-300">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-md">
            <div className="flex items-center gap-2.5">
              <img
                src={COMPANY_INFO.logoSrc}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="h-7 w-7 rounded-md object-cover"
              />
              <span className="font-display text-base font-bold tracking-tight text-white">
                {COMPANY_INFO.brandName}
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              {COMPANY_INFO.legalName} ·{' '}
              <span className="font-mono tabular-nums">CNPJ {COMPANY_INFO.cnpj}</span>
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              Desenvolvimento de aplicativos Android e sistemas web sob a marca{' '}
              {COMPANY_INFO.brandName}.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
            <a
              href="#portfolio"
              className="text-slate-300 transition-colors hover:text-white"
            >
              Portfólio
            </a>
            <a
              href="#engenharia"
              className="text-slate-300 transition-colors hover:text-white"
            >
              Engenharia
            </a>
            <a
              href="#institucional"
              className="text-slate-300 transition-colors hover:text-white"
            >
              Institucional
            </a>
            <a
              href="#privacidade"
              className="text-slate-300 transition-colors hover:text-white"
            >
              Privacidade e Termos
            </a>
            <a
              href={COMPANY_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 transition-colors hover:text-white"
            >
              GitHub
            </a>
            <a
              href="#contato"
              className="text-slate-300 transition-colors hover:text-white"
            >
              Contato
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.brandName}. Todos os direitos reservados.
          </p>
          <p>Legislação brasileira · Foro da comarca de domicílio do usuário/consumidor.</p>
        </div>
      </div>
    </footer>
  );
}
