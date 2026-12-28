import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';

export function InstitutionalSection() {
  const [copiedCnpj, setCopiedCnpj] = useState(false);

  const handleCopyCnpj = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY_INFO.cnpj);
    } catch {
      // Fallback for restricted clipboard contexts
    }
    setCopiedCnpj(true);
    window.setTimeout(() => setCopiedCnpj(false), 2500);
  };

  return (
    <section
      id="institucional"
      className="border-b border-slate-200/80 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#138A7B]">
              Identidade Corporativa &amp; Google Play
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1422] sm:text-4xl">
              Dados oficiais da empresa desenvolvedora.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {COMPANY_INFO.institutionalNote}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-500">
              {COMPANY_INFO.jurisdictionNote}
            </p>
          </div>

          <div className="lg:col-span-7">
            <dl className="divide-y divide-slate-200 border-t border-b border-slate-200">
              <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-3 sm:gap-6">
                <dt className="text-sm font-medium text-slate-500">Marca / Nome Fantasia</dt>
                <dd className="text-sm font-semibold text-[#0B1422] sm:col-span-2">
                  {COMPANY_INFO.brandName}
                </dd>
              </div>

              <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-3 sm:gap-6">
                <dt className="text-sm font-medium text-slate-500">
                  Razão Social (Titular)
                </dt>
                <dd className="text-sm font-semibold text-[#0B1422] sm:col-span-2">
                  {COMPANY_INFO.legalName}
                </dd>
              </div>

              <div className="grid grid-cols-1 items-center gap-2 py-5 sm:grid-cols-3 sm:gap-6">
                <dt className="text-sm font-medium text-slate-500">CNPJ</dt>
                <dd className="flex flex-wrap items-center justify-between gap-3 sm:col-span-2">
                  <span className="font-mono text-sm font-medium text-[#0B1422] tabular-nums">
                    {COMPANY_INFO.cnpj}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyCnpj}
                    className="inline-flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium text-[#0B1422] transition-colors hover:border-slate-300 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#138A7B]"
                  >
                    {copiedCnpj ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#138A7B]" aria-hidden="true" />
                        <span>CNPJ copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                        <span>Copiar CNPJ</span>
                      </>
                    )}
                  </button>
                </dd>
              </div>

              <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-3 sm:gap-6">
                <dt className="text-sm font-medium text-slate-500">GitHub Oficial</dt>
                <dd className="text-sm leading-relaxed text-[#0B1422] sm:col-span-2">
                  <a
                    href={COMPANY_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-fit font-mono font-medium underline decoration-slate-300 underline-offset-4 transition-colors hover:decoration-[#138A7B]"
                  >
                    {COMPANY_INFO.githubHandle}
                  </a>
                </dd>
              </div>

              <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-3 sm:gap-6">
                <dt className="text-sm font-medium text-slate-500">
                  Legislação &amp; Foro
                </dt>
                <dd className="text-sm leading-relaxed text-slate-700 sm:col-span-2">
                  Brasil — legislação brasileira vigente e foro da comarca de domicílio do usuário
                  ou consumidor. Endereço físico omitido publicamente por privacidade de MEI.
                </dd>
              </div>

              <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-3 sm:gap-6">
                <dt className="text-sm font-medium text-slate-500">Canais Oficiais</dt>
                <dd className="flex flex-col gap-1.5 text-sm text-[#0B1422] sm:col-span-2">
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="w-fit font-medium underline decoration-slate-300 underline-offset-4 transition-colors hover:decoration-[#138A7B]"
                  >
                    {COMPANY_INFO.email}
                  </a>
                  <a
                    href={COMPANY_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-fit font-mono text-sm text-slate-600 underline decoration-slate-300 underline-offset-4 tabular-nums transition-colors hover:text-[#0B1422] hover:decoration-[#138A7B]"
                  >
                    {COMPANY_INFO.phoneDisplay} (WhatsApp comercial)
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
