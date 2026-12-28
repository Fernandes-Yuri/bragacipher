import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';

export function HeroSection() {
  return (
    <section id="inicio" className="border-b border-slate-200/80 bg-[#F8FAFC]">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-[#138A7B]">
            Desenvolvimento de Software · Conta Oficial Google Play
          </p>

          <h1 className="mt-4 font-display text-[clamp(2.25rem,4vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-[#0B1422]">
            Engenharia de software e aplicativos sob a marca Braga Tech.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 lg:text-lg">
            Desenvolvedora brasileira focada na criação, publicação e manutenção contínua de
            aplicativos Android nativos e plataformas web. Este portal reúne nosso portfólio
            oficial, repositórios no GitHub, canais diretos de suporte e documentação de
            privacidade.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <a
              href="#portfolio"
              className="inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#138A7B] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0E6F63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#138A7B]"
            >
              <span>Explorar projetos</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={COMPANY_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-[#0B1422] transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#138A7B]"
            >
              <Github className="h-4 w-4 text-slate-700" aria-hidden="true" />
              <span>GitHub oficial</span>
              <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
            </a>

            <a
              href="#institucional"
              className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap text-sm font-medium text-[#0B1422] underline decoration-slate-300 underline-offset-4 transition-colors duration-150 hover:decoration-[#138A7B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#138A7B]"
            >
              Dados da empresa
            </a>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 border-t border-slate-200 pt-8 md:grid-cols-3 md:gap-10">
          <div>
            <p className="text-xs font-medium text-slate-500">Empresa Desenvolvedora</p>
            <p className="mt-1.5 text-sm font-semibold text-[#0B1422]">
              {COMPANY_INFO.legalName}
            </p>
            <p className="mt-0.5 font-mono text-xs text-slate-500 tabular-nums">
              CNPJ {COMPANY_INFO.cnpj}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500">Em desenvolvimento em destaque</p>
            <a
              href="https://cido.web.app"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1422] underline decoration-slate-300 underline-offset-4 transition-colors hover:decoration-[#138A7B]"
            >
              <span>Cido — Finanças pessoais offline</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#138A7B]" aria-hidden="true" />
            </a>
            <p className="mt-0.5 text-xs text-slate-500">
              Android nativo 100% on-device · cido.web.app
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500">Código &amp; Transparência</p>
            <a
              href={COMPANY_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-sm font-medium text-[#0B1422] underline decoration-slate-300 underline-offset-4 transition-colors hover:decoration-[#138A7B]"
            >
              <span>{COMPANY_INFO.githubHandle}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            </a>
            <p className="mt-0.5 text-xs text-slate-500">
              Repositórios públicos e documentação técnica
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
